"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  FaCalendarCheck, FaDownload, FaFilter, FaChevronLeft, 
  FaChevronRight, FaGraduationCap, FaUmbrellaBeach, FaUsers,
  FaBell, FaClock, FaPalette
} from 'react-icons/fa';
import { eventRegistry } from '@/lib/eventData';

export default function CalendarPage() {
  const [activeMonth, setActiveMonth] = useState("February 2026");

  const getMonthAbbr = (dateStr: string) => new Date(dateStr).toLocaleString('default', { month: 'short' });
  const getDayNum = (dateStr: string) => dateStr.split('-')[2];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-white">
      {/* 1. HEADER SECTION */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
        <div>
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black tracking-widest uppercase mb-4">
            <FaCalendarCheck /> Nexus Schedule 2025-26
          </motion.div>
          <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter leading-none">
            The Academic <br/><span className="text-blue-600 italic">Journey.</span>
          </h1>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-3 px-8 py-4 bg-white border-2 border-slate-100 rounded-2xl font-black text-xs uppercase tracking-widest hover:border-blue-500 transition-all">
            <FaDownload /> Download PDF
          </button>
          <button className="flex items-center gap-3 px-8 py-4 bg-blue-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-900 transition-all shadow-xl shadow-blue-200">
            <FaBell /> Sync to Phone
          </button>
        </div>
      </section>

      <div className="grid lg:grid-cols-3 gap-16">
        {/* 2. CALENDAR GRID */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-[3.5rem] border-2 border-slate-50 shadow-2xl p-8 md:p-12">
            <div className="flex items-center justify-between mb-12">
              <button className="p-4 hover:bg-slate-50 rounded-2xl transition-colors"><FaChevronLeft /></button>
              <h3 className="text-3xl font-black text-slate-900 tracking-tight">{activeMonth}</h3>
              <button className="p-4 hover:bg-slate-50 rounded-2xl transition-colors"><FaChevronRight /></button>
            </div>

            <div className="grid grid-cols-7 gap-2 mb-8">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                <div key={`header-${i}`} className="text-center text-[10px] font-black text-slate-300 uppercase py-4">{day}</div>
              ))}
              {Array.from({ length: 28 }).map((_, i) => {
                const day = i + 1;
                const dateStr = `2026-02-${day < 10 ? '0'+day : day}`;
                const matchedEvent = eventRegistry.find(e => e.date === dateStr);
                
                return (
                  <Link href={matchedEvent ? `/calendar/${matchedEvent.slug}` : '#'} key={`feb-day-${i}`}>
                    <motion.div 
                      whileHover={matchedEvent ? { scale: 1.05, y: -5 } : {}}
                      className={`aspect-square rounded-2xl flex flex-col items-center justify-center relative transition-all ${
                        matchedEvent ? 'bg-white border-2 border-slate-100 shadow-md ring-2 ring-transparent hover:ring-blue-500' : 'bg-slate-50/50'
                      }`}
                    >
                      <span className={`text-sm font-bold ${matchedEvent ? 'text-slate-900' : 'text-slate-400'}`}>{day}</span>
                      {matchedEvent && (
                        <div className={`w-1.5 h-1.5 rounded-full mt-1 ${
                          matchedEvent.type === 'blue' ? 'bg-blue-600' : matchedEvent.type === 'rose' ? 'bg-rose-600' : 'bg-emerald-600'
                        }`} />
                      )}
                    </motion.div>
                  </Link>
                );
              })}
            </div>
            {/* Legend as before... */}
          </div>
        </div>

        {/* 3. SIDEBAR WITH LINKS */}
        <aside className="space-y-8">
          <div className="bg-[#1A1F2B] rounded-[3rem] p-10 text-white shadow-2xl">
            <h4 className="text-xl font-black mb-8 flex items-center gap-3">
              <FaClock className="text-blue-400" /> Upcoming
            </h4>
            <div className="space-y-8">
              {eventRegistry.map((event, i) => (
                <Link href={`/calendar/${event.slug}`} key={`upcoming-${i}`} className="flex gap-6 group">
                  <div className={`shrink-0 w-14 h-14 rounded-2xl flex flex-col items-center justify-center font-black ${
                    event.type === 'blue' ? 'bg-blue-600' : event.type === 'rose' ? 'bg-rose-600' : 'bg-emerald-600'
                  }`}>
                    <span className="text-[10px] uppercase opacity-70">{getMonthAbbr(event.date)}</span>
                    <span className="text-xl">{getDayNum(event.date)}</span>
                  </div>
                  <div>
                    <h5 className="font-black group-hover:text-blue-400 transition-colors leading-tight mb-1">{event.title}</h5>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">{event.category}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}