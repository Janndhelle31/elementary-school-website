"use client";

import { motion } from 'framer-motion';
import { FaUserShield, FaUserGraduate, FaUserFriends, FaArrowRight, FaMagic } from 'react-icons/fa';
import Link from 'next/link';

const portals = [
  {
    role: "Faculty",
    description: "Manage your classroom, grade assignments, and connect with peers.",
    icon: FaUserGraduate,
    color: "bg-blue-100",
    textColor: "text-blue-600",
    hoverBg: "hover:bg-blue-50/50",
    path: "/portal/faculty",
    border: "border-blue-200",
    glow: "group-hover:shadow-blue-200/50"
  },
  {
    role: "Parent",
    description: "View student progress, school announcements, and track attendance.",
    icon: FaUserFriends,
    color: "bg-rose-100",
    textColor: "text-rose-600",
    hoverBg: "hover:bg-rose-50/50",
    path: "/portal/parent",
    border: "border-rose-200",
    glow: "group-hover:shadow-rose-200/50"
  },
  {
    role: "Admin",
    description: "System settings, enrollment management, and school-wide analytics.",
    icon: FaUserShield,
    color: "bg-emerald-100",
    textColor: "text-emerald-600",
    hoverBg: "hover:bg-emerald-50/50",
    path: "/portal/admin",
    border: "border-emerald-200",
    glow: "group-hover:shadow-emerald-200/50"
  }
];

export default function PortalPage() {
  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4 bg-slate-50/30">
      
      {/* Background Accent Gradients */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[30%] h-[30%] rounded-full bg-blue-100/40 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[30%] h-[30%] rounded-full bg-rose-100/40 blur-[120px]" />
      </div>

      <div className="max-w-6xl w-full">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 p-2 bg-white border border-slate-200 rounded-2xl mb-6 shadow-sm"
          >
            <div className="bg-amber-100 text-amber-600 p-1.5 rounded-lg text-xs">
              <FaMagic />
            </div>
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-2">
              Prototype Environment
            </span>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tight">
            Choose your <span className="text-blue-600">Gate</span>
          </h1>
          <p className="text-xl text-slate-500 font-medium max-w-xl mx-auto leading-relaxed">
            Select a role to experience the personalized dashboards designed for the SunriseNexus community.
          </p>
        </div>

        {/* Portal Options Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {portals.map((portal, index) => (
            <motion.div
              key={portal.role}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -12 }}
              className="group"
            >
              <Link href={portal.path} className="block h-full">
                <div className={`bg-white rounded-[3.5rem] p-10 border-2 ${portal.border} shadow-kinder ${portal.glow} transition-all duration-500 h-full flex flex-col items-center text-center relative overflow-hidden`}>
                  
                  {/* Subtle Background Glow on Hover */}
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${portal.hoverBg}`} />

                  <div className="relative z-10 flex flex-col items-center">
                    {/* Icon Circle */}
                    <div className={`w-24 h-24 rounded-[2.5rem] ${portal.color} ${portal.textColor} flex items-center justify-center text-4xl mb-8 rotate-3 group-hover:rotate-0 transition-all duration-500 shadow-inner`}>
                      <portal.icon />
                    </div>

                    <h3 className="text-2xl font-black text-slate-900 mb-4">
                      {portal.role} Portal
                    </h3>
                    
                    <p className="text-slate-500 font-medium text-sm leading-relaxed mb-10 flex-grow px-4">
                      {portal.description}
                    </p>

                    <div className={`flex items-center gap-3 font-black text-xs uppercase tracking-[0.2em] ${portal.textColor} bg-slate-50 px-6 py-3 rounded-2xl group-hover:bg-white transition-colors border border-transparent group-hover:border-slate-100 shadow-sm`}>
                      Enter Portal <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="text-center mt-20">
          <p className="text-slate-400 font-bold text-sm">
            Administrator? <button className="text-blue-600 hover:underline">Access system core settings</button>
          </p>
        </div>

      </div>
    </div>
  );
}