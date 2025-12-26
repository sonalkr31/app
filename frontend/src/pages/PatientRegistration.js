import { useState } from "react";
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

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const PatientRegistration = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    age: "",
    gender: "",
    emergency_contact: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(`${API}/patients`, {
        ...formData,
        age: parseInt(formData.age)
      });
      
      toast.success("Registration successful! You can now book an appointment.");
      localStorage.setItem('patientId', response.data.id);
      localStorage.setItem('patientName', response.data.name);
      
      setTimeout(() => {
        navigate('/book-appointment');
      }, 1000);
    } catch (error) {
      toast.error(error.response?.data?.detail || "Registration failed. Please try again.");
    } finally {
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
                Patient Registration
              </h1>
              <p className="text-lg text-gray-600">
                Fill in your details to register as a patient
              </p>
            </div>

            <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg">
              <div className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-gray-900 mb-2 block">Full Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    data-testid="patient-name-input"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="h-12 bg-white border-gray-300 focus:ring-2 focus:ring-[#0F766E]/20 focus:border-[#0F766E]"
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="email" className="text-gray-900 mb-2 block">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      data-testid="patient-email-input"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="h-12 bg-white border-gray-300 focus:ring-2 focus:ring-[#0F766E]/20 focus:border-[#0F766E]"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone" className="text-gray-900 mb-2 block">Phone Number *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      data-testid="patient-phone-input"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="h-12 bg-white border-gray-300 focus:ring-2 focus:ring-[#0F766E]/20 focus:border-[#0F766E]"
                      placeholder="+91 9876543210"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="address" className="text-gray-900 mb-2 block">Address *</Label>
                  <Input
                    id="address"
                    name="address"
                    data-testid="patient-address-input"
                    required
                    value={formData.address}
                    onChange={handleChange}
                    className="h-12 bg-white border-gray-300 focus:ring-2 focus:ring-[#0F766E]/20 focus:border-[#0F766E]"
                    placeholder="Enter your address"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="age" className="text-gray-900 mb-2 block">Age *</Label>
                    <Input
                      id="age"
                      name="age"
                      type="number"
                      data-testid="patient-age-input"
                      required
                      value={formData.age}
                      onChange={handleChange}
                      className="h-12 bg-white border-gray-300 focus:ring-2 focus:ring-[#0F766E]/20 focus:border-[#0F766E]"
                      placeholder="25"
                      min="1"
                      max="120"
                    />
                  </div>

                  <div>
                    <Label htmlFor="gender" className="text-gray-900 mb-2 block">Gender *</Label>
                    <Select 
                      required 
                      value={formData.gender} 
                      onValueChange={(value) => setFormData({...formData, gender: value})}
                    >
                      <SelectTrigger 
                        data-testid="patient-gender-select"
                        className="h-12 bg-white border-gray-300"
                      >
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="emergency_contact" className="text-gray-900 mb-2 block">
                    Emergency Contact Number *
                  </Label>
                  <Input
                    id="emergency_contact"
                    name="emergency_contact"
                    data-testid="patient-emergency-contact-input"
                    required
                    value={formData.emergency_contact}
                    onChange={handleChange}
                    className="h-12 bg-white border-gray-300 focus:ring-2 focus:ring-[#0F766E]/20 focus:border-[#0F766E]"
                    placeholder="+91 9876543210"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  data-testid="patient-register-submit-btn"
                  className="w-full h-12 bg-[#0F766E] hover:bg-[#0F766E]/90 text-white rounded-full shadow-lg shadow-[#0F766E]/20 transition-all hover:-translate-y-0.5"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Registering...
                    </>
                  ) : (
                    "Register"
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

export default PatientRegistration;
