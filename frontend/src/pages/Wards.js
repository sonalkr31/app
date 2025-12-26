import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Wards = () => {
  const [wards, setWards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWards();
  }, []);

  const fetchWards = async () => {
    try {
      const response = await axios.get(`${API}/wards`);
      setWards(response.data);
    } catch (error) {
      toast.error("Failed to load wards");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-[#0F766E]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <div className="px-6 md:px-12 lg:px-24 py-32">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-gray-900 mb-6">
              Wards & Rooms
            </h1>
            <p className="text-lg leading-relaxed text-gray-600 max-w-3xl mx-auto">
              Comfortable and well-equipped patient rooms designed for your comfort and recovery
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {wards.map((ward, index) => (
              <motion.div
                key={ward.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                data-testid={`ward-${ward.type.toLowerCase().replace(' ', '-')}`}
              >
                <div className="h-64 overflow-hidden">
                  <img 
                    src={ward.image_url}
                    alt={ward.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-semibold text-gray-900 mb-1">{ward.name}</h3>
                      <span className="inline-block px-3 py-1 bg-[#F0FDFA] text-[#0F766E] rounded-full text-sm font-medium">
                        {ward.type}
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-[#0F766E]">₹{ward.price_per_day}</div>
                      <div className="text-sm text-gray-600">per day</div>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-6">{ward.description}</p>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Facilities:</h4>
                    <div className="flex flex-wrap gap-2">
                      {ward.facilities.map((facility, idx) => (
                        <span 
                          key={idx}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm"
                        >
                          {facility}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {ward.available && (
                    <div className="mt-6 flex items-center text-sm text-green-600">
                      <div className="w-2 h-2 bg-green-600 rounded-full mr-2"></div>
                      Available Now
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wards;
