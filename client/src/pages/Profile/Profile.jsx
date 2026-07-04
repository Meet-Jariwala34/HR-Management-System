import React, { useState } from 'react';
import { Pencil, ArrowLeft, Upload, FileText, Lock, DollarSign, User as UserIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Profile({ role = 'admin' }) { // In a real app, pass the actual role and employee data
  const [activeTab, setActiveTab] = useState('resume');
  const navigate = useNavigate();

  // Tabs configuration based on wireframe rules
  const tabs = [
    { id: 'resume', label: 'Resume', icon: FileText },
    { id: 'private', label: 'Private Info', icon: Lock },
    // Only add Salary Info if the user viewing it is an admin
    ...(role === 'admin' ? [{ id: 'salary', label: 'Salary Info', icon: DollarSign }] : []),
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 font-sans selection:bg-indigo-500/30 pb-12">
      
      {/* Top Navigation (Simplified for Profile view context) */}
      <nav className="border-b border-neutral-800 bg-neutral-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16 gap-4">
            <button onClick={()=>{navigate('/')}} className="p-2 hover:bg-neutral-800 rounded-full transition-colors text-neutral-400 hover:text-white">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <span className="font-semibold text-lg tracking-tight">Employee Profile</span>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        
        {/* 1. Header & Basic Info Card */}
        <div className="bg-neutral-900/40 border border-neutral-800 rounded-2xl p-6 sm:p-8 mb-8">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            
            {/* Avatar Section */}
            <div className="relative group">
              <div className="w-32 h-32 bg-neutral-800 rounded-full border-4 border-neutral-900 shadow-xl flex items-center justify-center overflow-hidden">
                <UserIcon className="w-12 h-12 text-neutral-500" />
              </div>
              <button className="absolute bottom-0 right-0 p-2 bg-indigo-600 rounded-full text-white shadow-lg hover:bg-indigo-700 transition-colors border-2 border-neutral-900">
                <Pencil className="w-4 h-4" />
              </button>
            </div>

            {/* Top Details Grid */}
            <div className="flex-1 w-full">
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-3xl font-bold text-white tracking-tight border-b border-neutral-700 pb-2 inline-block">
                  Meet Jariwala
                </h1>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                <div className="space-y-4">
                  <div className="flex justify-between border-b border-neutral-800/60 pb-2">
                    <span className="text-neutral-500 text-sm">Login ID</span>
                    <span className="text-neutral-200 font-medium text-sm">OIMEJA20260001</span>
                  </div>
                  <div className="flex justify-between border-b border-neutral-800/60 pb-2">
                    <span className="text-neutral-500 text-sm">Email</span>
                    <span className="text-neutral-200 font-medium text-sm">meet@ckpcet.ac.in</span>
                  </div>
                  <div className="flex justify-between border-b border-neutral-800/60 pb-2">
                    <span className="text-neutral-500 text-sm">Mobile</span>
                    <span className="text-neutral-200 font-medium text-sm">+91 9428867728</span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between border-b border-neutral-800/60 pb-2">
                    <span className="text-neutral-500 text-sm">Company</span>
                    <span className="text-neutral-200 font-medium text-sm">Odoo India</span>
                  </div>
                  <div className="flex justify-between border-b border-neutral-800/60 pb-2">
                    <span className="text-neutral-500 text-sm">Department</span>
                    <span className="text-neutral-200 font-medium text-sm">Engineering</span>
                  </div>
                  <div className="flex justify-between border-b border-neutral-800/60 pb-2">
                    <span className="text-neutral-500 text-sm">Manager</span>
                    <span className="text-neutral-200 font-medium text-sm">John Doe</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Tabs Navigation */}
        <div className="flex space-x-1 border-b border-neutral-800 mb-8 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-indigo-500 text-indigo-400'
                  : 'border-transparent text-neutral-400 hover:text-neutral-200 hover:border-neutral-700'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* 3. Tab Contents */}
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
          
          {/* RESUME TAB */}
          {activeTab === 'resume' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-neutral-900/30 border border-neutral-800 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white">About</h3>
                    <Pencil className="w-4 h-4 text-neutral-500 cursor-pointer hover:text-white transition-colors" />
                  </div>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    Passionate Full-Stack Developer currently working with MERN stack and Supabase. Building scalable HRMS systems and focusing on clean architecture.
                  </p>
                </div>
                
                <div className="bg-neutral-900/30 border border-neutral-800 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white">What I love about my job</h3>
                    <Pencil className="w-4 h-4 text-neutral-500 cursor-pointer hover:text-white transition-colors" />
                  </div>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    Solving complex data structure problems, building seamless user interfaces, and seeing direct impact from the software I build.
                  </p>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="bg-neutral-900/30 border border-neutral-800 rounded-xl p-6 h-full">
                  <h3 className="text-lg font-semibold text-white mb-4 border-b border-neutral-800 pb-2">Skills</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-3 py-1 bg-neutral-800 rounded-md text-xs text-neutral-300 border border-neutral-700">React.js</span>
                    <span className="px-3 py-1 bg-neutral-800 rounded-md text-xs text-neutral-300 border border-neutral-700">Node.js</span>
                    <span className="px-3 py-1 bg-neutral-800 rounded-md text-xs text-neutral-300 border border-neutral-700">PostgreSQL</span>
                  </div>
                  <button className="text-indigo-400 text-sm hover:text-indigo-300 font-medium">+ Add Skills</button>
                </div>
              </div>
            </div>
          )}

          {/* PRIVATE INFO TAB */}
          {activeTab === 'private' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-neutral-900/30 border border-neutral-800 rounded-xl p-8">
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-white border-b border-neutral-800 pb-2">Personal Details</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Date of Birth', value: '15 Jan 2004' },
                    { label: 'Residing Address', value: 'Magdalla Gam, Surat' },
                    { label: 'Nationality', value: 'Indian' },
                    { label: 'Personal Email', value: 'meet@ckpcet.ac.in' },
                    { label: 'Gender', value: 'Male' },
                    { label: 'Marital Status', value: 'Single' },
                    { label: 'Date of Joining', value: '01 July 2026' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center group">
                      <span className="text-neutral-500 text-sm w-1/3">{item.label}</span>
                      <div className="flex-1 border-b border-neutral-700 border-dashed mx-4 group-hover:border-indigo-500/50 transition-colors"></div>
                      <span className="text-neutral-200 font-medium text-sm">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-white border-b border-neutral-800 pb-2">Bank Details</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Account Number', value: 'XXXX-XXXX-1234' },
                    { label: 'Bank Name', value: 'HDFC Bank' },
                    { label: 'IFSC Code', value: 'HDFC0001234' },
                    { label: 'PAN No', value: 'ABCDE1234F' },
                    { label: 'UAN No', value: '100000001234' },
                    { label: 'Emp Code', value: 'EMP-1001' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center group">
                      <span className="text-neutral-500 text-sm w-1/3">{item.label}</span>
                      <div className="flex-1 border-b border-neutral-700 border-dashed mx-4 group-hover:border-indigo-500/50 transition-colors"></div>
                      <span className="text-neutral-200 font-medium text-sm">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SALARY INFO TAB (ADMIN ONLY) */}
          {activeTab === 'salary' && role === 'admin' && (
            <div className="space-y-8 bg-neutral-900/30 border border-neutral-800 rounded-xl p-8">
              
              {/* Top Summary */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-6">
                  <div className="flex items-end gap-4">
                    <div className="w-1/3 text-neutral-500 text-sm">Month Wage</div>
                    <div className="flex-1 border-b border-neutral-600 pb-1 text-white font-medium text-lg">₹ 50,000</div>
                    <div className="text-neutral-500 text-sm">/ Month</div>
                  </div>
                  <div className="flex items-end gap-4">
                    <div className="w-1/3 text-neutral-500 text-sm">Yearly wage</div>
                    <div className="flex-1 border-b border-neutral-600 pb-1 text-white font-medium text-lg">₹ 6,00,000</div>
                    <div className="text-neutral-500 text-sm">/ Yearly</div>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="flex items-end gap-4">
                    <div className="w-1/2 text-neutral-500 text-sm">Working days in week</div>
                    <div className="flex-1 border-b border-neutral-600 pb-1 text-white font-medium text-lg text-center">5</div>
                    <div className="text-neutral-500 text-sm">Days</div>
                  </div>
                  <div className="flex items-end gap-4">
                    <div className="w-1/2 text-neutral-500 text-sm">Break Time</div>
                    <div className="flex-1 border-b border-neutral-600 pb-1 text-white font-medium text-lg text-center">1</div>
                    <div className="text-neutral-500 text-sm">/ hrs</div>
                  </div>
                </div>
              </div>

              <hr className="border-neutral-800" />

              {/* Breakdowns */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                
                {/* Salary Components */}
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-white">Salary Components</h3>
                  {[
                    { name: 'Basic Salary', amt: '25000.00', pct: '50.00 %' },
                    { name: 'House Rent Allowance', amt: '12500.00', pct: '50.00 %' },
                    { name: 'Standard Allowance', amt: '4167.00', pct: '16.67 %' },
                    { name: 'Performance Bonus', amt: '2082.50', pct: '8.33 %' },
                    { name: 'Leave Travel Allowance', amt: '2082.50', pct: '8.33 %' },
                  ].map((comp, idx) => (
                    <div key={idx} className="flex flex-col">
                      <div className="flex justify-between items-end gap-2 mb-1">
                        <span className="text-neutral-300 text-sm w-1/2">{comp.name}</span>
                        <div className="flex-1 flex items-end gap-2 text-sm">
                          <span className="flex-1 border-b border-neutral-600 text-right pb-1 text-emerald-400 font-medium">{comp.amt}</span>
                          <span className="text-neutral-500">₹ / month</span>
                        </div>
                        <div className="w-24 border-b border-neutral-600 text-right pb-1 text-white text-sm font-medium">{comp.pct}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Deductions */}
                <div className="space-y-8">
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-white">Provident Fund (PF) Contribution</h3>
                    <div className="flex justify-between items-end gap-2">
                      <span className="text-neutral-300 text-sm w-1/3">Employee PF</span>
                      <div className="flex-1 flex items-end gap-2 text-sm">
                        <span className="flex-1 border-b border-neutral-600 text-right pb-1 text-rose-400 font-medium">3000.00</span>
                        <span className="text-neutral-500">₹ / month</span>
                      </div>
                      <div className="w-20 border-b border-neutral-600 text-right pb-1 text-white text-sm font-medium">12.00 %</div>
                    </div>
                    <div className="flex justify-between items-end gap-2">
                      <span className="text-neutral-300 text-sm w-1/3">Employer PF</span>
                      <div className="flex-1 flex items-end gap-2 text-sm">
                        <span className="flex-1 border-b border-neutral-600 text-right pb-1 text-indigo-400 font-medium">3000.00</span>
                        <span className="text-neutral-500">₹ / month</span>
                      </div>
                      <div className="w-20 border-b border-neutral-600 text-right pb-1 text-white text-sm font-medium">12.00 %</div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-white">Tax Deductions</h3>
                    <div className="flex justify-between items-end gap-2">
                      <span className="text-neutral-300 text-sm w-1/3">Professional Tax</span>
                      <div className="flex-1 flex items-end gap-2 text-sm">
                        <span className="flex-1 border-b border-neutral-600 text-right pb-1 text-rose-400 font-medium">200.00</span>
                        <span className="text-neutral-500">₹ / month</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}