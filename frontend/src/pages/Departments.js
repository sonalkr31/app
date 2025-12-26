import Navigation from "@/components/Navigation";
import { motion } from "framer-motion";
import { Heart, Brain, Baby, Eye, Bone, Activity, Stethoscope, Users } from "lucide-react";

const departments = [
  { 
    icon: Heart, 
    name: "Cardiology", 
    description: "Expert heart care and cardiovascular treatments",
    specialists: "5 Specialists"
  },
  { 
    icon: Brain, 
    name: "Neurology", 
    description: "Advanced neurological care and brain treatments",
    specialists: "4 Specialists"
  },
  { 
    icon: Baby, 
    name: "Pediatrics", 
    description: "Comprehensive healthcare for children",
    specialists: "6 Specialists"
  },
  { 
    icon: Eye, 
    name: "Ophthalmology", 
    description: "Complete eye care and vision correction",
    specialists: "3 Specialists"
  },
  { 
    icon: Bone, 
    name: "Orthopedics", 
    description: "Bone, joint, and muscle care",
    specialists: "5 Specialists"
  },
  { 
    icon: Activity, 
    name: "Emergency", 
    description: "24/7 emergency medical services",
    specialists: "10+ Specialists"
  },
  { 
    icon: Stethoscope, 
    name: "General Medicine", 
    description: "Primary care and general health checkups",
    specialists: "8 Specialists"
  },
  { 
    icon: Users, 
    name: "Surgery", 
    description: "Advanced surgical procedures",
    specialists: "7 Specialists"
  }
];

const Departments = () => {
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
              Our Departments
            </h1>
            <p className="text-lg leading-relaxed text-gray-600 max-w-3xl mx-auto">
              World-class medical services across multiple specialties
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept, index) => (
              <motion.div
                key={dept.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl hover:shadow-teal-900/5 transition-all duration-300"
                data-testid={`department-${dept.name.toLowerCase().replace(' ', '-')}`}
              >
                <div className="mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#F0FDFA] text-[#0F766E] mb-4 group-hover:scale-110 transition-transform">
                    <dept.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-2">{dept.name}</h3>
                  <p className="text-gray-600 mb-3">{dept.description}</p>
                  <p className="text-sm text-[#0F766E] font-medium">{dept.specialists}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Departments;
