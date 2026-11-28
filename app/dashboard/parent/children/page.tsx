"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCheckCircle, FaAward, FaCalendarAlt } from 'react-icons/fa';

export default function ChildrenPage() {
  const achievements = [
    { title: "Perfect Attendance", date: "Jan 2026", icon: "📅", color: "bg-blue-50 text-blue-600" },
    { title: "Math Whiz", date: "Dec 2025", icon: "🔢", color: "bg-amber-50 text-amber-600" },
    { title: "Kindness Award", date: "Nov 2025", icon: "🤝", color: "bg-rose-50 text-rose-600" },
  ];

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto">
      <header className="mb-12">
        <h1 className="text-3xl font-black text-slate-900">Student Profile</h1>
        <p className="text-slate-500 font-medium">Academic Year 2025-2026</p>
      </header>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left: Quick Stats */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[3rem] shadow-kinder border border-rose-100 text-center">
            <div className="relative inline-block mb-4">
              <img src="https://images.unsplash.com/photo-1595830371391-893f240157f6?w=150" className="w-24 h-24 rounded-3xl object-cover border-4 border-rose-50" alt="Leo" />
              <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-2 rounded-xl text-xs"><FaCheckCircle /></div>
            </div>
            <h2 className="text-xl font-black text-slate-900">Leo Rodriguez</h2>
            <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-1">Grade 4-B</p>
          </div>

          <div className="bg-white p-6 rounded-[2.5rem] shadow-kinder border border-rose-100">
            <h3 className="font-black text-slate-800 mb-4 text-sm flex items-center gap-2"><FaCalendarAlt className="text-rose-500"/> Attendance</h3>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-black text-slate-900">98%</span>
              <span className="text-xs text-emerald-500 font-bold mb-1">Excellent</span>
            </div>
          </div>
        </div>

        {/* Right: Achievements & Progress */}
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white p-8 rounded-[3rem] shadow-kinder border border-rose-100">
            <h3 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2">
              <FaAward className="text-amber-400" /> Recent Badges
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {achievements.map((a, i) => (
                <div key={i} className={`${a.color} p-4 rounded-2xl text-center border border-white`}>
                  <div className="text-2xl mb-2">{a.icon}</div>
                  <p className="font-black text-xs leading-tight">{a.title}</p>
                  <p className="text-[10px] opacity-70 mt-1 font-bold">{a.date}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-slate-900 text-white p-8 rounded-[3rem] shadow-xl relative overflow-hidden">
             <div className="relative z-10">
               <h3 className="text-lg font-black mb-4 flex items-center gap-2">
                 <FaGraduationCap className="text-rose-400" /> Teacher's Notes
               </h3>
               <p className="text-slate-400 text-sm leading-relaxed italic">
                 "Leo has shown incredible growth in his reading comprehension this term. He is an active participant in group discussions and always helps his peers. Keep up the great work!"
               </p>
               <p className="mt-4 text-xs font-black text-rose-400 uppercase tracking-widest">— Dr. Jenkins</p>
             </div>
          </section>
        </div>
      </div>
    </div>
  );
}