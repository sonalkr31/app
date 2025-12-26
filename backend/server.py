from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta
import bcrypt
import jwt
import razorpay

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Razorpay client
razorpay_client = razorpay.Client(auth=(os.environ.get('RAZORPAY_KEY_ID', 'rzp_test_OeykL1pOeykL1p'), os.environ.get('RAZORPAY_KEY_SECRET', 'test_secret_OeykL1pOeykL1p')))

# JWT settings
JWT_SECRET = os.environ.get('JWT_SECRET', 'hospital_secret_key_change_in_production')
JWT_ALGORITHM = "HS256"
JWT_EXPIRATION_HOURS = 24

app = FastAPI()
api_router = APIRouter(prefix="/api")
security = HTTPBearer()

# Models
class PatientCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    address: str
    age: int
    gender: str
    emergency_contact: str

class Patient(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: str
    address: str
    age: int
    gender: str
    emergency_contact: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class AppointmentCreate(BaseModel):
    patient_id: str
    department: str
    appointment_date: str
    appointment_time: str
    reason: str

class Appointment(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    patient_id: str
    patient_name: Optional[str] = None
    department: str
    appointment_date: str
    appointment_time: str
    reason: str
    status: str = "pending"
    payment_status: str = "unpaid"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class WardCreate(BaseModel):
    name: str
    type: str
    description: str
    image_url: str
    facilities: List[str]
    price_per_day: float

class Ward(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    type: str
    description: str
    image_url: str
    facilities: List[str]
    price_per_day: float
    available: bool = True

class PaymentOrderCreate(BaseModel):
    appointment_id: str
    amount: int

class PaymentVerify(BaseModel):
    razorpay_order_id: str
    razorpay_payment_id: str
    razorpay_signature: str
    appointment_id: str

class AdminLogin(BaseModel):
    username: str
    password: str

class AdminResponse(BaseModel):
    token: str
    username: str

# Helper functions
def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(hours=JWT_EXPIRATION_HOURS)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, JWT_SECRET, algorithm=JWT_ALGORITHM)
    return encoded_jwt

async def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        token = credentials.credentials
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        return payload
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Token expired")
    except jwt.JWTError:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")

# Auth endpoints
@api_router.post("/auth/admin-login", response_model=AdminResponse)
async def admin_login(credentials: AdminLogin):
    # For demo, using simple admin credentials
    admin_username = os.environ.get('ADMIN_USERNAME', 'admin')
    admin_password = os.environ.get('ADMIN_PASSWORD', 'admin123')
    
    if credentials.username == admin_username and credentials.password == admin_password:
        token = create_access_token({"username": credentials.username, "role": "admin"})
        return AdminResponse(token=token, username=credentials.username)
    else:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")

# Patient endpoints
@api_router.post("/patients", response_model=Patient)
async def create_patient(patient_data: PatientCreate):
    patient = Patient(**patient_data.model_dump())
    doc = patient.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.patients.insert_one(doc)
    return patient

@api_router.get("/patients", response_model=List[Patient])
async def get_patients():
    patients = await db.patients.find({}, {"_id": 0}).to_list(1000)
    for patient in patients:
        if isinstance(patient.get('created_at'), str):
            patient['created_at'] = datetime.fromisoformat(patient['created_at'])
    return patients

# Appointment endpoints
@api_router.post("/appointments", response_model=Appointment)
async def create_appointment(appointment_data: AppointmentCreate):
    # Get patient info
    patient = await db.patients.find_one({"id": appointment_data.patient_id}, {"_id": 0})
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    
    appointment = Appointment(**appointment_data.model_dump(), patient_name=patient['name'])
    doc = appointment.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.appointments.insert_one(doc)
    return appointment

@api_router.get("/appointments", response_model=List[Appointment])
async def get_appointments():
    appointments = await db.appointments.find({}, {"_id": 0}).to_list(1000)
    for appt in appointments:
        if isinstance(appt.get('created_at'), str):
            appt['created_at'] = datetime.fromisoformat(appt['created_at'])
    return appointments

@api_router.put("/appointments/{appointment_id}")
async def update_appointment(appointment_id: str, status: str, payment_status: Optional[str] = None):
    update_data = {"status": status}
    if payment_status:
        update_data["payment_status"] = payment_status
    
    result = await db.appointments.update_one(
        {"id": appointment_id},
        {"$set": update_data}
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Appointment not found")
    
    return {"message": "Appointment updated successfully"}

# Ward endpoints
@api_router.get("/wards", response_model=List[Ward])
async def get_wards():
    wards = await db.wards.find({}, {"_id": 0}).to_list(100)
    return wards

@api_router.post("/wards", response_model=Ward)
async def create_ward(ward_data: WardCreate, payload: dict = Depends(verify_token)):
    ward = Ward(**ward_data.model_dump())
    doc = ward.model_dump()
    await db.wards.insert_one(doc)
    return ward

# Payment endpoints
@api_router.post("/payments/create-order")
async def create_payment_order(order_data: PaymentOrderCreate):
    try:
        razorpay_order = razorpay_client.order.create({
            "amount": order_data.amount,
            "currency": "INR",
            "payment_capture": 1
        })
        
        payment_doc = {
            "id": str(uuid.uuid4()),
            "appointment_id": order_data.appointment_id,
            "order_id": razorpay_order["id"],
            "amount": order_data.amount,
            "status": "created",
            "created_at": datetime.now(timezone.utc).isoformat()
        }
        await db.payments.insert_one(payment_doc)
        
        return {
            "order_id": razorpay_order["id"],
            "amount": razorpay_order["amount"],
            "currency": razorpay_order["currency"],
            "key_id": os.environ.get('RAZORPAY_KEY_ID', 'rzp_test_OeykL1pOeykL1p')
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Payment order creation failed: {str(e)}")

@api_router.post("/payments/verify")
async def verify_payment(payment_data: PaymentVerify):
    try:
        # Verify signature
        params_dict = {
            'razorpay_order_id': payment_data.razorpay_order_id,
            'razorpay_payment_id': payment_data.razorpay_payment_id,
            'razorpay_signature': payment_data.razorpay_signature
        }
        
        razorpay_client.utility.verify_payment_signature(params_dict)
        
        # Update payment status
        await db.payments.update_one(
            {"order_id": payment_data.razorpay_order_id},
            {"$set": {"status": "completed", "payment_id": payment_data.razorpay_payment_id}}
        )
        
        # Update appointment payment status
        await db.appointments.update_one(
            {"id": payment_data.appointment_id},
            {"$set": {"payment_status": "paid", "status": "confirmed"}}
        )
        
        return {"message": "Payment verified successfully", "status": "success"}
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Payment verification failed: {str(e)}")

# Dashboard stats
@api_router.get("/stats")
async def get_stats(payload: dict = Depends(verify_token)):
    total_patients = await db.patients.count_documents({})
    total_appointments = await db.appointments.count_documents({})
    pending_appointments = await db.appointments.count_documents({"status": "pending"})
    confirmed_appointments = await db.appointments.count_documents({"status": "confirmed"})
    total_revenue = await db.payments.count_documents({"status": "completed"})
    
    return {
        "total_patients": total_patients,
        "total_appointments": total_appointments,
        "pending_appointments": pending_appointments,
        "confirmed_appointments": confirmed_appointments,
        "total_revenue": total_revenue * 500
    }

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

@app.on_event("startup")
async def startup_seed_data():
    # Seed default wards if empty
    ward_count = await db.wards.count_documents({})
    if ward_count == 0:
        default_wards = [
            {
                "id": str(uuid.uuid4()),
                "name": "General Ward",
                "type": "General",
                "description": "Comfortable general ward with basic amenities",
                "image_url": "https://images.pexels.com/photos/7789647/pexels-photo-7789647.jpeg",
                "facilities": ["24/7 Nursing Care", "Clean Linens", "TV", "Visitor Seating"],
                "price_per_day": 1500,
                "available": True
            },
            {
                "id": str(uuid.uuid4()),
                "name": "Private Room",
                "type": "Private",
                "description": "Private room with attached bathroom and premium amenities",
                "image_url": "https://images.pexels.com/photos/6758773/pexels-photo-6758773.jpeg",
                "facilities": ["Private Bathroom", "AC", "TV", "Refrigerator", "24/7 Care"],
                "price_per_day": 3500,
                "available": True
            },
            {
                "id": str(uuid.uuid4()),
                "name": "ICU",
                "type": "Critical Care",
                "description": "Intensive Care Unit with advanced monitoring",
                "image_url": "https://images.pexels.com/photos/7089401/pexels-photo-7089401.jpeg",
                "facilities": ["24/7 Monitoring", "Ventilator Support", "Specialized Nursing", "Emergency Equipment"],
                "price_per_day": 8000,
                "available": True
            },
            {
                "id": str(uuid.uuid4()),
                "name": "Deluxe Suite",
                "type": "Premium",
                "description": "Luxurious suite with living area and premium services",
                "image_url": "https://images.pexels.com/photos/6629338/pexels-photo-6629338.jpeg",
                "facilities": ["Living Area", "Private Bathroom", "AC", "Smart TV", "Mini Bar", "Butler Service"],
                "price_per_day": 6000,
                "available": True
            }
        ]
        await db.wards.insert_many(default_wards)
        logger.info("Seeded default wards")