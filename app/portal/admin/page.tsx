"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaUserShield, FaArrowLeft, FaMagic } from 'react-icons/fa';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminLoginPage() {
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const router = useRouter();

  const handleDemoLogin = () => {
    setIsLoggingIn(true);
    setTimeout(() => {
      router.push('/dashboard/admin');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-slate-900">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-md w-full">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-slate-500 hover:text-emerald-400 font-bold text-sm mb-8 transition-colors">
          <FaArrowLeft /> System Exit
        </Link>

        <div className="bg-slate-800 rounded-[3rem] p-10 border-2 border-slate-700 shadow-2xl overflow-hidden relative">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#10b981 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          
          <div className="relative z-10 text-center mb-10 text-white">
            <div className="w-20 h-20 bg-emerald-500 text-white rounded-[2rem] flex items-center justify-center text-3xl mx-auto mb-6"><FaUserShield /></div>
            <h1 className="text-3xl font-black">Nexus Admin</h1>
          </div>

          <button 
            onClick={handleDemoLogin}
            className="relative z-10 w-full bg-emerald-500 text-slate-900 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-emerald-400 transition-all flex items-center justify-center gap-3"
          >
             {isLoggingIn ? "Booting System..." : "Initialize Session"}
          </button>

          <button 
            onClick={handleDemoLogin}
            className="mt-8 relative z-10 w-full flex items-center justify-between p-4 bg-slate-900/50 hover:bg-emerald-500/10 border border-slate-700 rounded-2xl transition-all group"
          >
            <div className="flex items-center gap-3">
              <span className="text-lg">🛡️</span>
              <div className="text-left">
                <p className="text-xs font-black text-emerald-400 leading-none">Quick Bypass</p>
                <p className="text-[10px] font-mono text-slate-600 mt-1 uppercase">Root Control</p>
              </div>
            </div>
            <FaMagic className="text-emerald-500" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}