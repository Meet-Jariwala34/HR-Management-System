import React, { useState, useContext } from 'react';
import { FiMail, FiLock, FiUser, FiPhone } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");

  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const toggleAuthMode = (e) => {
    e.preventDefault();
    setIsLogin(!isLogin);
  };

  // Unified submission handler
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevents default button behavior

    try {
      if (isLogin) {
        // --- LOGIN LOGIC ---
        if (!id || !password) {
          toast.info("Email and Password are required");
          return; // Halts execution
        }

        // Ensure this URL matches your Express route exactly
        const res = await axios.post("http://localhost:5000/account/login", {
          email: id,
          password: password,
        });

        // Check status directly since 'success' flag was missing in backend
        if (res.data.success) {
          toast.success("Login successful!");
          // Use res.data.user (updated backend below) or res.data.employee
          const userData = res.data.user || res.data.employee; 
          login(userData, res.data.token);
          navigate('/');
        }

      } else {
        // --- SIGN UP LOGIC ---
        if (!name || !id || !password || !confirm || !number) {
          toast.info("All fields are required");
          return; // Halts execution
        }

        if (password !== confirm) {
          toast.info("Passwords do not match");
          return; // Halts execution
        }

        const res = await axios.post("http://localhost:5000/account/register", {
          name: name,
          email: id,
          password: password,
          role: "employee",
        });

        if (res.data.success || res.status === 201) {
          toast.success(res.data.message || "Account created!");
          login(res.data.user, res.data.token);
          navigate('/');
        }
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || error.response?.data?.error || "Authentication failed";
      toast.error(errorMsg);
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-gray-200 font-sans selection:bg-purple-500/30">
      
      {/* LEFT COLUMN: The Form Area */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-24 relative z-10 transition-all duration-500">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8">
             <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center font-bold text-white shadow-lg">
                HR
             </div>
             <span className="text-xl font-bold tracking-wider">HRMS</span>
          </div>

          <div className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-wide">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-gray-500 text-sm md:text-base">
              {isLogin 
                ? 'Enter your credentials to access your workspace.' 
                : 'Register your company details to get started.'}
            </p>
          </div>

          <form className="flex flex-col gap-4">
            
            {/* SIGN UP FIELDS */}
            {!isLogin && (
              <div className="flex flex-col gap-4 animate-fade-in-down">              
                <div className="relative">
                  <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input 
                    value={name}
                    onChange={(e)=> setName(e.target.value)}
                    type="text" 
                    placeholder="Full Name"
                    className="w-full bg-[#121212] border border-gray-800 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-600 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all"
                  />
                </div>

                <div className="relative">
                  <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input 
                    type="number"
                    value={number}
                    onChange={(e)=> setNumber(e.target.value)}
                    maxLength={10} 
                    placeholder="Phone Number"
                    className="appearance-none w-full bg-[#121212] border border-gray-800 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-600 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all"
                  />
                </div>
              </div>
            )}

            {/* COMMON FIELDS */}
            <div className="relative">
              <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input 
                value={id}
                onChange={(e)=> setId(e.target.value)}
                type="email" 
                placeholder={isLogin ? "Login ID / Email" : "Email Address"}
                className="w-full bg-[#121212] border border-gray-800 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-600 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all"
              />
            </div>
            
            <div className="relative">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input 
                type="password" 
                value={password}
                onChange={(e)=> setPassword(e.target.value)}
                placeholder="Password"
                className="w-full bg-[#121212] border border-gray-800 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-600 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all"
              />
            </div>

            {/* CONFIRM PASSWORD */}
            {!isLogin && (
              <div className="relative animate-fade-in-down">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input 
                  type="password" 
                  value={confirm}
                  onChange={(e)=> setConfirm(e.target.value)}
                  placeholder="Confirm Password"
                  className="w-full bg-[#121212] border border-gray-800 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-600 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all"
                />
              </div>
            )}

            {isLogin && (
              <div className="flex justify-end mt-1">
                <button type="button" className="text-sm text-purple-400 hover:text-purple-300 transition-colors">
                  Forgot password?
                </button>
              </div>
            )}

            <button 
              type="button" 
              onClick={handleSubmit} // Replaced with unified function
              className="mt-4 w-full bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-purple-900/20 transform hover:-translate-y-0.5 transition-all duration-200"
            >
              {isLogin ? 'SIGN IN' : 'CREATE ACCOUNT'}
            </button>
          </form>
          
          <div className="mt-8 text-center border-t border-gray-800/60 pt-6">
            <p className="text-sm text-gray-400">
              {isLogin ? "Don't have an Account? " : "Already have an account? "}
              <button 
                onClick={toggleAuthMode}
                className="text-purple-400 hover:text-purple-300 font-semibold transition-colors focus:outline-none ml-1"
              >
                {isLogin ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Desktop Branding Area */}
      <div className="hidden lg:flex w-1/2 bg-[#121212] relative items-center justify-center overflow-hidden border-l border-gray-800">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-900/20 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-10 left-10 w-72 h-72 bg-blue-900/20 rounded-full blur-[80px]"></div>
        </div>

        <div className="relative z-10 p-16 text-center max-w-lg">
          <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-2xl mb-8">
            <span className="text-4xl font-bold text-white">HR</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-6 leading-tight">
            Streamline your workforce management.
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed">
            The all-in-one platform to track attendance, manage time-off, and handle payroll with absolute precision.
          </p>
          
          <div className="mt-12 p-4 bg-gray-900/50 border border-gray-800 rounded-2xl backdrop-blur-sm shadow-xl flex gap-4 items-center">
            <div className="w-12 h-12 rounded-full bg-green-900/50 flex items-center justify-center border border-green-800/50">
              <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-white">Attendance Synced</p>
              <p className="text-xs text-gray-500">Live data tracking active</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}