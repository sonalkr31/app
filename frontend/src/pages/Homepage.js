import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Heart, Users, Stethoscope, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import { motion } from "framer-motion";

const Homepage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-blue-50">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative px-6 md:px-12 lg:px-24 pt-32 pb-20 md:pb-32">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-tight text-gray-900 mb-6">
              Healing with
              <span className="block text-[#0F766E]">Human Touch</span>
            </h1>
            <p className="text-lg leading-relaxed text-gray-600 mb-8">
              Providing compassionate, world-class healthcare services to our community. 
              Your health and well-being are our top priorities.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/book-appointment">
                <Button 
                  size="lg" 
                  className="rounded-full bg-[#0F766E] hover:bg-[#0F766E]/90 shadow-lg shadow-[#0F766E]/20 transition-all hover:-translate-y-0.5"
                  data-testid="hero-book-appointment-btn"
                >
                  Book Appointment
                </Button>
              </Link>
              <a href="tel:+911234567890">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="rounded-full border-gray-300 hover:bg-[#F0FDFA] hover:text-[#0F766E]"
                  data-testid="hero-emergency-call-btn"
                >
                  <Phone className="mr-2 h-4 w-4" />
                  Emergency Call
                </Button>
              </a>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1597807037496-c56a1d8bc29a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBob3NwaXRhbCUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3IlMjBhcmNoaXRlY3R1cmV8ZW58MHx8fHwxNzY2Njc2MzUxfDA&ixlib=rb-4.1.0&q=85"
              alt="Modern Hospital Building"
              className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="px-6 md:px-12 lg:px-24 py-12">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Users, label: "Patients Served", value: "10,000+" },
            { icon: Stethoscope, label: "Expert Doctors", value: "50+" },
            { icon: Building2, label: "Departments", value: "15+" },
            { icon: Heart, label: "Success Rate", value: "98%" }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white border border-gray-200 rounded-2xl p-6 text-center shadow-sm hover:shadow-xl transition-all duration-300"
              data-testid={`stat-${stat.label.toLowerCase().replace(' ', '-')}`}
            >
              <stat.icon className="h-10 w-10 text-[#0F766E] mx-auto mb-3" />
              <div className="text-3xl font-semibold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="px-6 md:px-12 lg:px-24 py-20 md:py-32">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive healthcare services tailored to your needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Emergency Care",
                description: "24/7 emergency services with rapid response team",
                image: "https://images.pexels.com/photos/7089401/pexels-photo-7089401.jpeg",
                link: "/departments"
              },
              {
                title: "Specialized Treatment",
                description: "Expert care across 15+ medical specialties",
                image: "https://images.pexels.com/photos/7465698/pexels-photo-7465698.jpeg",
                link: "/departments"
              },
              {
                title: "Premium Wards",
                description: "Comfortable and well-equipped patient rooms",
                image: "https://images.pexels.com/photos/7789647/pexels-photo-7789647.jpeg",
                link: "/wards"
              }
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="group bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                data-testid={`service-${service.title.toLowerCase().replace(' ', '-')}`}
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <Link to={service.link}>
                    <Button 
                      variant="ghost" 
                      className="hover:bg-[#F0FDFA] hover:text-[#0F766E] p-0"
                      data-testid={`learn-more-${service.title.toLowerCase().replace(' ', '-')}-btn`}
                    >
                      Learn More →
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-[#0F766E]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-white mb-6">
            Ready to Take Care of Your Health?
          </h2>
          <p className="text-lg text-white/90 mb-8">
            Register as a patient and book your appointment online
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/register">
              <Button 
                size="lg" 
                className="rounded-full bg-white text-[#0F766E] hover:bg-white/90 shadow-lg"
                data-testid="cta-register-btn"
              >
                Register Now
              </Button>
            </Link>
            <Link to="/book-appointment">
              <Button 
                size="lg" 
                variant="outline" 
                className="rounded-full border-white text-white hover:bg-white/10"
                data-testid="cta-book-appointment-btn"
              >
                Book Appointment
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="px-6 md:px-12 lg:px-24 py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center" data-testid="contact-phone">
            <Phone className="h-12 w-12 text-[#0F766E] mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Call Us</h3>
            <p className="text-gray-600">+91 123 456 7890</p>
            <p className="text-gray-600">24/7 Emergency Hotline</p>
          </div>
          <div className="text-center" data-testid="contact-email">
            <Mail className="h-12 w-12 text-[#0F766E] mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Email Us</h3>
            <p className="text-gray-600">info@hospitalcare.com</p>
            <p className="text-gray-600">support@hospitalcare.com</p>
          </div>
          <div className="text-center" data-testid="contact-address">
            <MapPin className="h-12 w-12 text-[#0F766E] mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Visit Us</h3>
            <p className="text-gray-600">123 Healthcare Street</p>
            <p className="text-gray-600">Medical District, City 560001</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white px-6 md:px-12 lg:px-24 py-12">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">
            © 2025 Hospital Care. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;
