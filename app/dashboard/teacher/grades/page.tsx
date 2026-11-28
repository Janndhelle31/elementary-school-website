"use client";

import React from 'react';
import { FaChartLine, FaArrowUp, FaGraduationCap } from 'react-icons/fa';

export default function GradesPage() {
  return (
    <div className="p-10 max-w-5xl">
      <h1 className="text-3xl font-black text-slate-900 mb-10">Gradebook Analytics</h1>

      <div className="grid md:grid-cols-2 gap-8 mb-10">
        <div className="bg-white p-8 rounded-[3rem] shadow-kinder border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-black text-slate-800 flex items-center gap-2"><FaChartLine className="text-blue-500"/> Average Score</h3>
            <span className="text-emerald-500 font-black flex items-center gap-1 text-sm"><FaArrowUp /> 4%</span>
          </div>
          <p className="text-5xl font-black text-slate-900">88.4%</p>
          <p className="text-slate-400 text-sm mt-2 font-medium">Up from 84% last semester</p>
        </div>

        <div className="bg-blue-600 p-8 rounded-[3rem] text-white shadow-xl">
          <h3 className="font-black mb-6 flex items-center gap-2"><FaGraduationCap /> Pending Reviews</h3>
          <p className="text-5xl font-black">12</p>
          <p className="text-blue-100 text-sm mt-2 font-medium">Assignments waiting for feedback</p>
        </div>
      </div>

      <div className="bg-white rounded-[3rem] p-8 shadow-kinder border border-slate-100">
        <h3 className="font-black text-slate-800 mb-6">Recent Assessments</h3>
        <div className="space-y-4">
          {['Unit 2: Solar System', 'Weekly Spelling Bee', 'Creative Writing #4'].map((test, i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
              <p className="font-bold text-slate-700">{test}</p>
              <button className="text-xs font-black text-blue-600 uppercase tracking-widest">Edit Grades</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}