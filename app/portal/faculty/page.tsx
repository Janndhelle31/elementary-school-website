"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaUserGraduate, FaArrowLeft, FaMagic } from 'react-icons/fa';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function FacultyLoginPage() {
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const router = useRouter();

  const handleDemoLogin = (e?: React.FormEvent) => {
    e?.preventDefault();
    setIsLoggingIn(true);
    // Visual delay to make it look like it's "thinking"
    setTimeout(() => {
      router.push('/dashboard/teacher');
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-slate-50/50">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-md w-full">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-slate-400 hover:text-blue-600 font-bold text-sm mb-8 transition-colors">
          <FaArrowLeft /> Back to Selection
        </Link>

        <div className="glass rounded-[3rem] p-10 border-2 border-white shadow-kinder bg-white/80 backdrop-blur-xl">
          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-blue-600 text-white rounded-[2rem] flex items-center justify-center text-3xl mx-auto mb-6 shadow-lg rotate-3"><FaUserGraduate /></div>
            <h1 className="text-3xl font-black text-slate-900">Faculty Login</h1>
          </div>

          <form onSubmit={handleDemoLogin} className="space-y-4">
            <input type="email" placeholder="Email" className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:outline-none transition-all" />
            <input type="password" placeholder="Password" className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:outline-none transition-all" />
            <button type="submit" className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-blue-700 transition-all">
              {isLoggingIn ? "Authenticating..." : "Sign In"}
            </button>
          </form>

          <button 
            onClick={() => handleDemoLogin()}
            className="mt-8 w-full flex items-center justify-between p-4 bg-blue-50 hover:bg-blue-100 rounded-2xl transition-all group border-2 border-dashed border-blue-200"
          >
            <div className="flex items-center gap-3">
              <span className="text-lg">👩‍🏫</span>
              <div className="text-left">
                <p className="text-xs font-black text-blue-900">Demo Account</p>
                <p className="text-[10px] font-bold text-blue-600/60 uppercase">One-Click Entry</p>
              </div>
            </div>
            <FaMagic className="text-blue-400 group-hover:rotate-12 transition-transform" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}