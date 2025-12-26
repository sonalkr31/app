import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import axios from "axios";
import { Loader2, Lock } from "lucide-react";
import { motion } from "framer-motion";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminLogin = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [credentials, setCredentials] = useState({
    username: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(`${API}/auth/admin-login`, credentials);
      
      localStorage.setItem('adminToken', response.data.token);
      localStorage.setItem('adminUsername', response.data.username);
      
      toast.success("Login successful!");
      navigate('/admin');
    } catch (error) {
      toast.error(error.response?.data?.detail || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-blue-50 flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#0F766E] text-white mb-4">
            <Lock className="h-8 w-8" />
          </div>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 mb-2">
            Admin Login
          </h1>
          <p className="text-gray-600">Access the admin dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg">
          <div className="space-y-6">
            <div>
              <Label htmlFor="username" className="text-gray-900 mb-2 block">Username</Label>
              <Input
                id="username"
                data-testid="admin-username-input"
                required
                value={credentials.username}
                onChange={(e) => setCredentials({...credentials, username: e.target.value})}
                className="h-12 bg-white border-gray-300 focus:ring-2 focus:ring-[#0F766E]/20 focus:border-[#0F766E]"
                placeholder="Enter username"
              />
            </div>

            <div>
              <Label htmlFor="password" className="text-gray-900 mb-2 block">Password</Label>
              <Input
                id="password"
                type="password"
                data-testid="admin-password-input"
                required
                value={credentials.password}
                onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                className="h-12 bg-white border-gray-300 focus:ring-2 focus:ring-[#0F766E]/20 focus:border-[#0F766E]"
                placeholder="Enter password"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              data-testid="admin-login-btn"
              className="w-full h-12 bg-[#0F766E] hover:bg-[#0F766E]/90 text-white rounded-full shadow-lg shadow-[#0F766E]/20 transition-all hover:-translate-y-0.5"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Logging in...
                </>
              ) : (
                "Login"
              )}
            </Button>
            
            <p className="text-sm text-center text-gray-500 mt-4">
              Default credentials: admin / admin123
            </p>
          </div>
        </form>

        <div className="mt-6 text-center">
          <a href="/" className="text-[#0F766E] hover:underline">
            ← Back to Homepage
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
