"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaUserFriends, FaArrowLeft, FaMagic } from 'react-icons/fa';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function ParentLoginPage() {
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const router = useRouter();

  const handleDemoLogin = (e?: React.FormEvent) => {
    e?.preventDefault();
    setIsLoggingIn(true);
    setTimeout(() => {
      router.push('/dashboard/parent');
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-slate-50/50">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-md w-full">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-slate-400 hover:text-rose-500 font-bold text-sm mb-8 transition-colors">
          <FaArrowLeft /> Back to Selection
        </Link>

        <div className="glass rounded-[3rem] p-10 border-2 border-white shadow-kinder bg-white/80 backdrop-blur-xl">
          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-rose-500 text-white rounded-[2rem] flex items-center justify-center text-3xl mx-auto mb-6 shadow-lg -rotate-3"><FaUserFriends /></div>
            <h1 className="text-3xl font-black text-slate-900">Parent Portal</h1>
          </div>

          <button 
            onClick={() => handleDemoLogin()}
            className="w-full bg-rose-500 text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-rose-600 transition-all flex items-center justify-center gap-3"
          >
             {isLoggingIn ? "Opening Portal..." : "Enter Portal"}
          </button>

          <button 
            onClick={() => handleDemoLogin()}
            className="mt-8 w-full flex items-center justify-between p-4 bg-rose-50 hover:bg-rose-100 rounded-2xl transition-all group border-2 border-dashed border-rose-200"
          >
            <div className="flex items-center gap-3">
              <span className="text-lg">🏠</span>
              <div className="text-left leading-none">
                <p className="text-xs font-black text-rose-900">Parent Account</p>
                <p className="text-[10px] font-bold text-rose-600/60 mt-1 italic">Quick Access</p>
              </div>
            </div>
            <FaMagic className="text-rose-400" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}