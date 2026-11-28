"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaUtensils, FaCreditCard, FaArrowRight, FaCommentDots } from 'react-icons/fa';

export default function ParentDashboard() {
  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto">
      <header className="mb-10 flex items-end justify-between">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Family Portal</h1>
          <p className="text-slate-500 font-medium">
            Welcome back • Tracking progress for <span className="text-rose-500 font-bold underline decoration-rose-200 underline-offset-4">Leo Rodriguez</span>
          </p>
        </div>
        <motion.div 
          whileHover={{ rotate: 0 }}
          className="w-20 h-20 bg-white p-1.5 rounded-[2rem] shadow-xl rotate-6 border border-rose-50"
        >
           <img 
             src="https://images.unsplash.com/photo-1595830371391-893f240157f6?w=150" 
             className="w-full h-full object-cover rounded-[1.5rem]" 
             alt="Student Profile" 
           />
        </motion.div>
      </header>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Journal Section */}
        <div className="bg-white rounded-[3.5rem] p-8 md:p-10 shadow-kinder border border-rose-100 lg:col-span-2">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <FaStar className="text-amber-400" /> Daily Learning Journal
            </h3>
            <button className="text-xs font-black text-rose-500 hover:bg-rose-50 px-4 py-2 rounded-xl transition-all">
              View All History
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {[
              { activity: 'Mathematics', note: 'Mastered counting up to 50 today!', mood: '🤩', color: 'bg-blue-50/50' },
              { activity: 'Art Class', note: 'Created a masterpiece with watercolors.', mood: '🎨', color: 'bg-purple-50/50' },
              { activity: 'Social Play', note: 'Shared toys beautifully during recess.', mood: '🤝', color: 'bg-emerald-50/50' },
              { activity: 'Physical Ed', note: 'Very active during playground time.', mood: '🏃‍♂️', color: 'bg-rose-50/50' },
            ].map((item, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`${item.color} p-6 rounded-[2.5rem] border border-white group hover:shadow-lg hover:bg-white transition-all cursor-default`}
              >
                <div className="flex justify-between items-start mb-2">
                  <p className="font-black text-slate-800">{item.activity}</p>
                  <span className="text-xl group-hover:scale-125 transition-transform">{item.mood}</span>
                </div>
                <p className="text-xs text-slate-500 font-medium leading-relaxed">{item.note}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Sidebar Info */}
        <div className="space-y-6">
          {/* Lunch Menu */}
          <div className="bg-white rounded-[3rem] p-8 shadow-kinder border border-rose-100 text-center relative overflow-hidden group">
            <div className="w-16 h-16 bg-rose-100 text-rose-500 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4 group-hover:rotate-12 transition-transform">
              <FaUtensils />
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Today's Lunch</p>
            <p className="font-black text-slate-800 mt-1">Organic Pasta & Veggies</p>
          </div>

          {/* Payment Card */}
          <div className="bg-slate-900 rounded-[3rem] p-8 text-white shadow-xl relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-rose-500/10 rounded-full blur-2xl" />
            <h3 className="text-lg font-black mb-1 flex items-center gap-2">
              <FaCreditCard className="text-rose-400" /> Tuition Fees
            </h3>
            <p className="text-slate-400 text-[10px] mb-6 font-mono tracking-tighter">REF: #NX-2026-004</p>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Pending</p>
                <p className="text-3xl font-black">$450.00</p>
              </div>
              <button className="bg-rose-500 p-5 rounded-2xl hover:bg-rose-600 transition-all hover:translate-x-1 shadow-lg shadow-rose-500/20">
                <FaArrowRight />
              </button>
            </div>
          </div>

          {/* Teacher Message Shortcut */}
          <div className="bg-rose-500 rounded-[3rem] p-8 text-white shadow-xl flex items-center justify-between cursor-pointer hover:bg-rose-600 transition-all">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <FaCommentDots />
              </div>
              <span className="font-black text-sm uppercase tracking-wider">Chat with Teacher</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}