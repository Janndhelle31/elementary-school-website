"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaUsers, FaBookOpen, FaCalendarCheck, FaClock, FaBell, 
  FaSearch, FaPlus, FaCheck 
} from 'react-icons/fa';

export default function TeacherDashboard() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Grade Science Projects", done: false },
    { id: 2, text: "Prepare Monday Slides", done: true },
  ]);

  const stats = [
    { label: 'Total Students', value: '24', icon: <FaUsers />, color: 'bg-blue-500' },
    { label: 'To Grade', value: '12', icon: <FaBookOpen />, color: 'bg-indigo-500' },
    { label: 'Attendance', value: '98%', icon: <FaCalendarCheck />, color: 'bg-emerald-500' },
  ];

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto">
      {/* Header with Search */}
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Daily Digest</h1>
          <p className="text-slate-500 font-medium">Dr. Jenkins • Class 4-B Dashboard</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative group">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Find a student..." 
              className="pl-12 pr-6 py-3 bg-white border border-slate-200 rounded-2xl w-full md:w-64 focus:outline-none focus:ring-4 focus:ring-blue-500/5 transition-all shadow-sm"
            />
          </div>
          <button className="p-4 bg-white rounded-2xl shadow-sm text-slate-400 hover:text-blue-600 transition-colors relative border border-slate-100">
            <FaBell />
            <span className="absolute top-3.5 right-3.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
          </button>
        </div>
      </header>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {stats.map((stat, i) => (
          <motion.div 
            key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-[2.5rem] shadow-kinder border border-white flex items-center gap-5 group hover:scale-[1.02] transition-transform cursor-pointer"
          >
            <div className={`${stat.color} w-14 h-14 rounded-2xl flex items-center justify-center text-white text-xl shadow-lg transition-transform group-hover:rotate-6`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
              <p className="text-2xl font-black text-slate-900">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Live Classroom Section */}
          <section className="bg-white rounded-[3rem] p-8 shadow-kinder border border-white">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
                <FaClock className="text-blue-500" /> Live Classroom
              </h3>
              <button className="flex items-center gap-2 text-xs font-black uppercase text-blue-600 bg-blue-50 px-4 py-2 rounded-xl hover:bg-blue-100 transition-all">
                <FaPlus /> Take Attendance
              </button>
            </div>
            
            <div className="space-y-4">
              {[
                { time: '09:00 AM', subject: 'Early Literacy', room: 'Room 102', status: 'Live', progress: 65 },
                { time: '11:30 AM', subject: 'Creative Arts', room: 'Studio B', status: 'Upcoming', progress: 0 },
              ].map((item, i) => (
                <div key={i} className="p-6 bg-slate-50 rounded-[2.5rem] border border-transparent hover:border-blue-100 hover:bg-white hover:shadow-xl transition-all group">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm text-blue-600 font-black text-xs">{item.time.split(' ')[0]}</div>
                      <div>
                        <p className="font-black text-slate-800">{item.subject}</p>
                        <p className="text-xs text-slate-400 font-bold">{item.room}</p>
                      </div>
                    </div>
                    <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${item.status === 'Live' ? 'bg-emerald-100 text-emerald-600 animate-pulse' : 'bg-slate-200 text-slate-500'}`}>
                      {item.status}
                    </span>
                  </div>
                  {item.status === 'Live' && (
                    <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${item.progress}%` }} className="bg-blue-500 h-full" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Student Spotlight */}
          <section className="bg-slate-900 rounded-[3rem] p-8 text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-blue-500/20 transition-colors" />
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 bg-gradient-to-tr from-amber-400 to-rose-400 rounded-2xl p-1 shadow-lg">
                  <img src="https://images.unsplash.com/photo-1595830371391-893f240157f6?w=100" className="w-full h-full object-cover rounded-xl" alt="Student" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-amber-400 uppercase tracking-[0.2em] mb-1">Weekly Hero</p>
                  <h4 className="text-xl font-black">Sarah Parker</h4>
                  <p className="text-xs text-slate-400">Mastered "Long Division" with 100% accuracy!</p>
                </div>
              </div>
              <button className="bg-white/10 hover:bg-white text-white hover:text-slate-900 px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap">Send Praise</button>
            </div>
          </section>
        </div>

        {/* Right Column: Task Manager */}
        <div className="space-y-6">
          <section className="bg-white rounded-[3rem] p-8 shadow-kinder border border-white">
            <h3 className="text-lg font-black text-slate-900 mb-6">Today's Tasks</h3>
            <div className="space-y-3">
              {tasks.map((task) => (
                <div 
                  key={task.id} 
                  onClick={() => setTasks(tasks.map(t => t.id === task.id ? {...t, done: !t.done} : t))}
                  className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl cursor-pointer hover:bg-slate-100 transition-all group"
                >
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center border-2 transition-all ${task.done ? 'bg-blue-500 border-blue-500 text-white' : 'bg-white border-slate-200'}`}>
                    {task.done && <FaCheck className="text-[10px]" />}
                  </div>
                  <span className={`text-sm font-bold ${task.done ? 'text-slate-300 line-through' : 'text-slate-600'}`}>
                    {task.text}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Quick Class Mood Toggle */}
          <section className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-[3rem] p-8 text-white shadow-xl shadow-blue-200">
            <h3 className="text-lg font-black mb-4">Class Mood</h3>
            <div className="flex justify-between">
              {['😊', '🤔', '😴', '🎨'].map((emoji, i) => (
                <button key={i} className="w-12 h-12 bg-white/10 hover:bg-white/30 rounded-2xl text-xl flex items-center justify-center transition-all hover:scale-110 active:scale-95">
                  {emoji}
                </button>
              ))}
            </div>
            <p className="text-[10px] text-blue-200 font-bold mt-6 uppercase text-center tracking-widest">Broadcast to Parents</p>
          </section>
        </div>
      </div>
    </div>
  );
}