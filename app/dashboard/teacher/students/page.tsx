"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaPhone, FaEllipsisV, FaPlus } from 'react-icons/fa';

const students = [
  { id: 1, name: "Sarah Parker", emoji: "👧", points: 12, status: "Present" },
  { id: 2, name: "Leo Rodriguez", emoji: "👦", points: 8, status: "Present" },
  { id: 3, name: "Mina Chen", emoji: "👧", points: 15, status: "Absent" },
];

export default function StudentsPage() {
  return (
    <div className="p-10 max-w-5xl">
      <header className="mb-10 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-slate-900">My Students</h1>
          <p className="text-slate-500 font-medium">Class 4-B • 24 Active Students</p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2">
          <FaPlus /> Add Student
        </button>
      </header>

      <div className="grid gap-4">
        {students.map((student, i) => (
          <motion.div 
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
            key={student.id} 
            className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between group hover:border-blue-200 transition-all"
          >
            <div className="flex items-center gap-5">
              <div className="text-3xl bg-slate-50 w-14 h-14 rounded-2xl flex items-center justify-center">
                {student.emoji}
              </div>
              <div>
                <h3 className="font-black text-slate-800">{student.name}</h3>
                <span className={`text-[10px] font-black uppercase ${student.status === 'Present' ? 'text-emerald-500' : 'text-rose-500'}`}>
                  ● {student.status}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="text-center">
                <p className="text-[10px] font-black text-slate-400 uppercase">Star Points</p>
                <div className="flex items-center justify-center gap-1 text-amber-500 font-black">
                  <FaStar /> {student.points}
                </div>
              </div>
              <div className="flex gap-2">
                <button className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all"><FaPhone /></button>
                <button className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all"><FaEllipsisV /></button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}