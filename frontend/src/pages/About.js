import Navigation from "@/components/Navigation";
import { motion } from "framer-motion";
import { Heart, Award, Users, Shield } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <div className="px-6 md:px-12 lg:px-24 py-32">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-gray-900 mb-6">
              About Our Hospital
            </h1>
            <p className="text-lg leading-relaxed text-gray-600 max-w-3xl mx-auto">
              Committed to providing exceptional healthcare services with compassion, 
              integrity, and excellence since our establishment.
            </p>
          </motion.div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gradient-to-br from-teal-50 to-white border border-gray-200 rounded-2xl p-8"
              data-testid="mission-section"
            >
              <Heart className="h-12 w-12 text-[#0F766E] mb-4" />
              <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed">
                To deliver world-class healthcare services that are accessible, affordable, 
                and compassionate. We strive to improve the health and well-being of our 
                community through innovative treatments and patient-centered care.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-gradient-to-br from-blue-50 to-white border border-gray-200 rounded-2xl p-8"
              data-testid="vision-section"
            >
              <Shield className="h-12 w-12 text-[#0F766E] mb-4" />
              <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">Our Vision</h2>
              <p className="text-gray-600 leading-relaxed">
                To be the most trusted healthcare provider in the region, recognized for 
                our clinical excellence, cutting-edge technology, and unwavering commitment 
                to patient safety and satisfaction.
              </p>
            </motion.div>
          </div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-20"
          >
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-8 text-center">
              Our Core Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { icon: Heart, title: "Compassion", desc: "Caring for every patient with empathy" },
                { icon: Award, title: "Excellence", desc: "Delivering the highest quality care" },
                { icon: Users, title: "Teamwork", desc: "Collaborating for better outcomes" },
                { icon: Shield, title: "Integrity", desc: "Maintaining trust and transparency" }
              ].map((value, index) => (
                <div 
                  key={value.title}
                  className="bg-white border border-gray-200 rounded-xl p-6 text-center hover:shadow-lg transition-shadow"
                  data-testid={`value-${value.title.toLowerCase()}`}
                >
                  <value.icon className="h-10 w-10 text-[#0F766E] mx-auto mb-3" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-sm text-gray-600">{value.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Team Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="rounded-2xl overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.pexels.com/photos/7465698/pexels-photo-7465698.jpeg"
              alt="Medical Team"
              className="w-full h-[500px] object-cover"
            />
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            {[
              { value: "25+", label: "Years of Service" },
              { value: "50+", label: "Specialist Doctors" },
              { value: "15+", label: "Departments" },
              { value: "10,000+", label: "Happy Patients" }
            ].map((stat) => (
              <div key={stat.label} data-testid={`about-stat-${stat.label.toLowerCase().replace(' ', '-')}`}>
                <div className="text-4xl font-bold text-[#0F766E] mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;
