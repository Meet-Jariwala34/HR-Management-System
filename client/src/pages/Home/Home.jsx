import React, { useState , useContext, useEffect} from 'react';
import { Search, LogOut, User as UserIcon, CheckCircle2, Circle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import axios from 'axios';

export default function Home() {

  const { user, logout } = useContext(AuthContext);

  // State for the profile dropdown menu
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();
  
  // State for simulating check-in status (red/green dot)
  const [isCheckedIn, setIsCheckedIn] = useState(false);

  // 1. New State for real database employees
  const [employees, setEmployees] = useState([]);

  const toggleCheckStatus = async () => {
    try {
      const endpoint = isCheckedIn ? 'check-out' : 'check-in';
      // Make sure you send the JWT token in the headers!
      await axios.post(`http://localhost:5000/api/attendance/${endpoint}`, {}, {
        headers: { Authorization: `Bearer ${localStorage.getItem('loginToken')}` }
      });
      
      setIsCheckedIn(!isCheckedIn);
      toast.success(isCheckedIn ? "Checked out!" : "Checked in!");
    } catch (error) {
      toast.error("Failed to update status.");
    }
  };

  // 3. Fetch real data on component mount
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        // Make sure this matches the route you just created!
        const res = await axios.get('http://localhost:5000/api/user/employees'); 
        setEmployees(res.data);
      } catch (error) {
        console.error("Failed to fetch employees:", error);
      }
    };

    fetchEmployees();
  }, []);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 font-sans selection:bg-indigo-500/30">
      
      {/* 1. Top Navigation Bar */}
      <nav className="border-b border-neutral-800 bg-neutral-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Left side: Logo and Main Tabs */}
            <div className="flex items-center space-x-8">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-indigo-600 flex items-center justify-center font-bold text-white tracking-tighter">
                  HR
                </div>
                <span className="font-semibold text-lg tracking-tight hidden sm:block">Nexus</span>
              </div>
              
              <div className="hidden md:flex space-x-1">
                <button className="px-4 py-2 rounded-md bg-neutral-800 text-white font-medium text-sm transition-colors">
                  Employees
                </button>
                <button onClick={toggleCheckStatus} className="px-4 py-2 rounded-md text-neutral-400 hover:text-white hover:bg-neutral-800/50 font-medium text-sm transition-colors">
                  Attendance
                </button>
                <button className="px-4 py-2 rounded-md text-neutral-400 hover:text-white hover:bg-neutral-800/50 font-medium text-sm transition-colors">
                  Time Off
                </button>
              </div>
            </div>

            {/* Right side: Status Indicator & Profile Dropdown */}
            <div className="flex items-center space-x-6">
              
              {/* Check-In Status Dot */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-neutral-500 font-medium uppercase tracking-wider hidden sm:block">
                  {isCheckedIn ? 'Checked In' : 'Checked Out'}
                </span>
                <button 
                  onClick={() => setIsCheckedIn(!isCheckedIn)}
                  className={`w-4 h-4 rounded-full transition-colors shadow-sm ${
                    isCheckedIn ? 'bg-emerald-500 shadow-emerald-500/20' : 'bg-rose-500 shadow-rose-500/20'
                  }`}
                  title="Toggle Check-in Status"
                />
              </div>

              {/* Profile Menu Trigger */}
              <div className="relative">
                <button 
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center justify-center w-9 h-9 rounded-full bg-indigo-500/10 border border-indigo-500/20 hover:border-indigo-500/50 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-neutral-900"
                >
                  <UserIcon className="w-5 h-5 text-indigo-400" />
                </button>

                {/* Dropdown Menu */}
                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-neutral-900 border border-neutral-800 rounded-xl shadow-xl py-1 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="px-4 py-3 border-b border-neutral-800 mb-1">
                      <p className="text-sm font-medium text-white">Current User</p>
                      <p className="text-xs text-neutral-400 truncate">user@company.com</p>
                    </div>
                    <button onClick={()=>{navigate('/profile')}} className="w-full text-left px-4 py-2 text-sm text-neutral-300 hover:bg-neutral-800 hover:text-white transition-colors flex items-center gap-2">
                      <UserIcon className="w-4 h-4" /> My Profile
                    </button>
                    <button 
                      onClick={() => setIsCheckedIn(!isCheckedIn)}
                      className="w-full text-left px-4 py-2 text-sm text-neutral-300 hover:bg-neutral-800 hover:text-white transition-colors flex items-center gap-2"
                    >
                      {isCheckedIn ? <Circle className="w-4 h-4 text-rose-400" /> : <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                      {isCheckedIn ? 'Check Out' : 'Check In'}
                    </button>
                    <div className="h-px bg-neutral-800 my-1" />
                    <button onClick={logout} className="w-full text-left px-4 py-2 text-sm text-rose-400 hover:bg-neutral-800 transition-colors flex items-center gap-2">
                      <LogOut className="w-4 h-4" /> Log Out
                    </button>
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>
      </nav>

      {/* 2. Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Toolbar: New Button & Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          {/* Conditionally render admin features */}
      {user?.role === 'admin' && (
        <button onClick={()=>{navigate('/add')}} className='bg-indigo-600 px-4 py-2 font-normal text-white rounded cursor-pointer'>NEW EMPLOYEE (Admin Only)</button>
      )}
          
          <div className="relative w-full sm:w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-neutral-500" />
            </div>
            <input 
              type="text" 
              placeholder="Search employees..." 
              className="block w-full pl-10 pr-3 py-2.5 border border-neutral-800 rounded-lg leading-5 bg-neutral-900/50 text-neutral-300 placeholder-neutral-500 focus:outline-none focus:bg-neutral-900 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 sm:text-sm transition-all"
            />
          </div>
        </div>

        {/* 3. Employee Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {employees.map((emp) => (
            <div 
              key={emp.id} 
              className="group relative bg-neutral-900/40 border border-neutral-800 rounded-2xl p-6 hover:bg-neutral-900 hover:border-neutral-700 transition-all cursor-pointer shadow-sm hover:shadow-xl"
            >
              {/* Status Indicator inside card */}
              <div className="absolute top-6 right-6">
                 <div className={`w-2.5 h-2.5 rounded-full border border-neutral-900 ${
                   emp.status === 'online' ? 'bg-emerald-500' : 'bg-neutral-600'
                 }`} />
              </div>

              <div className="flex flex-col items-center text-center">
                {/* Avatar Placeholder */}
                <div className="w-20 h-20 bg-gradient-to-tr from-neutral-800 to-neutral-700 rounded-full flex items-center justify-center mb-4 border-2 border-neutral-800 group-hover:border-indigo-500/30 transition-colors">
                  <UserIcon className="w-8 h-8 text-neutral-500" />
                </div>
                
                {/* Employee Details */}
                <h3 className="text-base font-semibold text-white tracking-tight">
                  {emp.full_name}
                </h3>
                <p className="text-xs text-neutral-500 mt-0.5 truncate w-full px-2">
                  {emp.email}
                </p>
                
                {/* ID / Badge */}
                <span className="mt-4 px-3 py-1 text-xs font-medium bg-neutral-800/50 text-neutral-500 rounded-md border border-neutral-800/80">
                  EMP-{1000 + emp.id}
                </span>
              </div>
            </div>
          ))}
        </div>

      </main>
    </div>
  );
}