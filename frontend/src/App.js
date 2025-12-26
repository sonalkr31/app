import { BrowserRouter, Routes, Route } from "react-router-dom";
import "@/App.css";
import Homepage from "@/pages/Homepage";
import About from "@/pages/About";
import Departments from "@/pages/Departments";
import Wards from "@/pages/Wards";
import PatientRegistration from "@/pages/PatientRegistration";
import BookAppointment from "@/pages/BookAppointment";
import AdminLogin from "@/pages/AdminLogin";
import AdminDashboard from "@/pages/AdminDashboard";
import Contact from "@/pages/Contact";
import { Toaster } from "@/components/ui/sonner";

function App() {
  return (
    <div className="App">
      <Toaster position="top-right" />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/about" element={<About />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/wards" element={<Wards />} />
          <Route path="/register" element={<PatientRegistration />} />
          <Route path="/book-appointment" element={<BookAppointment />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
