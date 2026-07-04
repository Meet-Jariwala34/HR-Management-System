import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { ArrowLeft, User as UserIcon, Mail, Lock, Shield } from 'lucide-react';

export default function AddEmployee() {
  const navigate = useNavigate();
  
  // State for the new employee
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'employee' // Default to employee
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.password) {
      return toast.info("Please fill out all required fields.");
    }

    setIsLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/account/register", formData);

      if (res.data.success || res.status === 201) {
        toast.success(`${formData.name} has been added to the system!`);
        // We purposely DO NOT call the login() context here so the Admin stays logged in
        navigate('/',{ replace: true }); 
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || error.response?.data?.error || "Failed to add employee";
      toast.error(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 font-sans selection:bg-indigo-500/30 pb-12">
      
      {/* Top Navigation */}
      <nav className="border-b border-neutral-800 bg-neutral-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16 gap-4">
            <button 
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-neutral-800 rounded-full transition-colors text-neutral-400 hover:text-white focus:outline-none"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <span className="font-semibold text-lg tracking-tight">Add New Employee</span>
          </div>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="bg-neutral-900/40 border border-neutral-800 rounded-2xl p-8 shadow-xl">
          
          <div className="mb-8 border-b border-neutral-800 pb-6">
            <h2 className="text-2xl font-bold text-white mb-2">Employee Details</h2>
            <p className="text-neutral-500 text-sm">
              Create a new account. The system will automatically generate their unique Employee ID (e.g., OIMEJA20260001).
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-400 ml-1">Full Name</label>
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" />
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g., Jane Doe"
                    className="w-full bg-[#121212] border border-neutral-800 rounded-xl py-3 pl-12 pr-4 text-white placeholder-neutral-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-400 ml-1">Company Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" />
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="jane.doe@company.com"
                    className="w-full bg-[#121212] border border-neutral-800 rounded-xl py-3 pl-12 pr-4 text-white placeholder-neutral-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Temporary Password */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-400 ml-1">Temporary Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" />
                  <input 
                    type="text" 
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Set an initial password"
                    className="w-full bg-[#121212] border border-neutral-800 rounded-xl py-3 pl-12 pr-4 text-white placeholder-neutral-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all"
                  />
                </div>
              </div>

              {/* System Role */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-400 ml-1">System Role</label>
                <div className="relative">
                  <Shield className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500 pointer-events-none" />
                  <select 
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className="appearance-none w-full bg-[#121212] border border-neutral-800 rounded-xl py-3 pl-12 pr-10 text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all cursor-pointer"
                  >
                    <option value="employee">Standard Employee</option>
                    <option value="admin">HR Admin (Full Access)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-neutral-800 flex justify-end gap-4">
              <button 
                type="button"
                onClick={() => navigate('/')}
                className="px-6 py-2.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors font-medium"
              >
                Cancel
              </button>
              <button 
                type="submit"
                disabled={isLoading}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors font-medium shadow-lg shadow-indigo-900/20 disabled:opacity-50"
              >
                {isLoading ? 'Creating...' : 'Create Employee'}
              </button>
            </div>
          </form>

        </div>
      </main>
    </div>
  );
}