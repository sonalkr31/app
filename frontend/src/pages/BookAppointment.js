import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import axios from "axios";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import useRazorpay from "react-razorpay";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const departments = [
  "Cardiology", "Neurology", "Pediatrics", "Ophthalmology", 
  "Orthopedics", "Emergency", "General Medicine", "Surgery"
];

const BookAppointment = () => {
  const navigate = useNavigate();
  const [Razorpay] = useRazorpay();
  const [loading, setLoading] = useState(false);
  const [patients, setPatients] = useState([]);
  const [formData, setFormData] = useState({
    patient_id: "",
    department: "",
    appointment_date: "",
    appointment_time: "",
    reason: ""
  });

  useEffect(() => {
    fetchPatients();
    
    // Pre-fill patient if coming from registration
    const patientId = localStorage.getItem('patientId');
    if (patientId) {
      setFormData(prev => ({ ...prev, patient_id: patientId }));
    }
  }, []);

  const fetchPatients = async () => {
    try {
      const response = await axios.get(`${API}/patients`);
      setPatients(response.data);
    } catch (error) {
      console.error("Failed to load patients", error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePayment = async (appointmentId) => {
    try {
      // Create Razorpay order
      const orderResponse = await axios.post(`${API}/payments/create-order`, {
        appointment_id: appointmentId,
        amount: 50000 // 500 INR in paise
      });

      const options = {
        key: orderResponse.data.key_id,
        amount: orderResponse.data.amount,
        currency: orderResponse.data.currency,
        order_id: orderResponse.data.order_id,
        name: "Hospital Care",
        description: "Appointment Booking Fee",
        handler: async (response) => {
          try {
            // Verify payment
            await axios.post(`${API}/payments/verify`, {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              appointment_id: appointmentId
            });
            
            toast.success("Payment successful! Your appointment is confirmed.");
            setTimeout(() => {
              navigate('/');
            }, 2000);
          } catch (error) {
            toast.error("Payment verification failed");
          }
        },
        prefill: {
          name: patients.find(p => p.id === formData.patient_id)?.name || "",
          email: patients.find(p => p.id === formData.patient_id)?.email || "",
          contact: patients.find(p => p.id === formData.patient_id)?.phone || ""
        },
        theme: {
          color: "#0F766E"
        }
      };

      const rzp = new Razorpay(options);
      rzp.open();
    } catch (error) {
      toast.error("Payment initialization failed");
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Create appointment
      const response = await axios.post(`${API}/appointments`, formData);
      
      toast.success("Appointment created! Proceeding to payment...");
      
      // Initiate payment
      await handlePayment(response.data.id);
    } catch (error) {
      toast.error(error.response?.data?.detail || "Appointment booking failed");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-blue-50">
      <Navigation />
      
      <div className="px-6 md:px-12 lg:px-24 py-32">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 mb-4">
                Book Appointment
              </h1>
              <p className="text-lg text-gray-600">
                Schedule your visit with our specialists
              </p>
              <div className="mt-4 inline-flex items-center px-4 py-2 bg-[#F0FDFA] text-[#0F766E] rounded-full">
                <span className="font-semibold">Consultation Fee: ₹500</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg">
              <div className="space-y-6">
                <div>
                  <Label htmlFor="patient_id" className="text-gray-900 mb-2 block">
                    Select Patient *
                  </Label>
                  <Select 
                    required 
                    value={formData.patient_id} 
                    onValueChange={(value) => setFormData({...formData, patient_id: value})}
                  >
                    <SelectTrigger 
                      data-testid="appointment-patient-select"
                      className="h-12 bg-white border-gray-300"
                    >
                      <SelectValue placeholder="Choose patient" />
                    </SelectTrigger>
                    <SelectContent>
                      {patients.map(patient => (
                        <SelectItem key={patient.id} value={patient.id}>
                          {patient.name} - {patient.email}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-gray-500 mt-2">
                    Not registered? <a href="/register" className="text-[#0F766E] hover:underline">Register here</a>
                  </p>
                </div>

                <div>
                  <Label htmlFor="department" className="text-gray-900 mb-2 block">
                    Department *
                  </Label>
                  <Select 
                    required 
                    value={formData.department} 
                    onValueChange={(value) => setFormData({...formData, department: value})}
                  >
                    <SelectTrigger 
                      data-testid="appointment-department-select"
                      className="h-12 bg-white border-gray-300"
                    >
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map(dept => (
                        <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="appointment_date" className="text-gray-900 mb-2 block">
                      Appointment Date *
                    </Label>
                    <Input
                      id="appointment_date"
                      name="appointment_date"
                      type="date"
                      data-testid="appointment-date-input"
                      required
                      value={formData.appointment_date}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                      className="h-12 bg-white border-gray-300 focus:ring-2 focus:ring-[#0F766E]/20 focus:border-[#0F766E]"
                    />
                  </div>

                  <div>
                    <Label htmlFor="appointment_time" className="text-gray-900 mb-2 block">
                      Appointment Time *
                    </Label>
                    <Input
                      id="appointment_time"
                      name="appointment_time"
                      type="time"
                      data-testid="appointment-time-input"
                      required
                      value={formData.appointment_time}
                      onChange={handleChange}
                      className="h-12 bg-white border-gray-300 focus:ring-2 focus:ring-[#0F766E]/20 focus:border-[#0F766E]"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="reason" className="text-gray-900 mb-2 block">
                    Reason for Visit *
                  </Label>
                  <Input
                    id="reason"
                    name="reason"
                    data-testid="appointment-reason-input"
                    required
                    value={formData.reason}
                    onChange={handleChange}
                    className="h-12 bg-white border-gray-300 focus:ring-2 focus:ring-[#0F766E]/20 focus:border-[#0F766E]"
                    placeholder="Brief description of your concern"
                  />
                </div>

                <div className="bg-[#F0FDFA] border border-[#0F766E]/20 rounded-xl p-4">
                  <p className="text-sm text-gray-700">
                    <strong>Note:</strong> You will be redirected to secure payment gateway to complete your booking. 
                    Payment of ₹500 is required to confirm your appointment.
                  </p>
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  data-testid="appointment-submit-btn"
                  className="w-full h-12 bg-[#0F766E] hover:bg-[#0F766E]/90 text-white rounded-full shadow-lg shadow-[#0F766E]/20 transition-all hover:-translate-y-0.5"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    "Proceed to Payment"
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;
