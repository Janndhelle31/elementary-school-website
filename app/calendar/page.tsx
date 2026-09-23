"use client";

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { demoData } from '@/lib/demoData';
import {
  FaCalendarCheck, FaDownload, FaFilter, FaChevronLeft,
  FaChevronRight, FaGraduationCap, FaUmbrellaBeach, FaUsers,
  FaBell, FaClock, FaPalette
} from 'react-icons/fa';

// Helper function - moved outside component
const slugify = (text: string) =>
  text.toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');

export default function CalendarPage() {
  // 1. Data Integration
  const events = useMemo(() => demoData.getAllCalendarEvents(), []);
  const [activeMonth] = useState("February 2026");
  const [isLoading] = useState(false); // For future loading states

  // Helper functions
  const getMonthAbbr = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleString('default', { month: 'short' });
    } catch {
      return '???';
    }
  };

  const getDayNum = (dateStr: string) => {
    try {
      return dateStr.split('-')[2];
    } catch {
      return '??';
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 bg-white">
        <div className="animate-pulse">
          <div className="h-12 bg-gray-200 rounded w-1/4 mb-8"></div>
          <div className="h-32 bg-gray-200 rounded w-full"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-white">
      
      {/* 1. Header & Controls */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black tracking-widest uppercase mb-4"
          >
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
        
        {/* 2. Main Calendar View */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-[3.5rem] border-2 border-slate-50 shadow-2xl p-8 md:p-12">
            <div className="flex items-center justify-between mb-12">
              <button className="p-4 hover:bg-slate-50 rounded-2xl transition-colors">
                <FaChevronLeft />
              </button>
              <h3 className="text-3xl font-black text-slate-900 tracking-tight">{activeMonth}</h3>
              <button className="p-4 hover:bg-slate-50 rounded-2xl transition-colors">
                <FaChevronRight />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-2 mb-8">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                <div key={`header-${i}`} className="text-center text-[10px] font-black text-slate-300 uppercase py-4">
                  {day}
                </div>
              ))}

              {Array.from({ length: 28 }).map((_, i) => {
                const day = i + 1;
                const dateStr = `2026-02-${day < 10 ? '0' + day : day}`;
                const dayEvents = events.filter(e => e.date === dateStr);
                const primaryEvent = dayEvents[0]; // Take first event if multiple
                
                const calendarDay = (
                  <motion.div
                    whileHover={primaryEvent ? { scale: 1.05, y: -5 } : {}}
                    className={`aspect-square rounded-2xl flex flex-col items-center justify-center relative transition-all border-2 ${
                      primaryEvent
                        ? 'bg-white border-slate-100 shadow-sm cursor-pointer'
                        : 'bg-slate-50/50 border-transparent cursor-default'
                    }`}
                  >
                    <span className={`text-sm font-bold ${primaryEvent ? 'text-slate-900' : 'text-slate-400'}`}>
                      {day}
                    </span>
                    {primaryEvent && (
                      <div className={`w-1.5 h-1.5 rounded-full mt-1 ${
                        primaryEvent.type === 'blue' ? 'bg-blue-600' :
                        primaryEvent.type === 'rose' ? 'bg-rose-600' :
                        'bg-emerald-600'
                      }`} />
                    )}
                    {dayEvents.length > 1 && (
                      <div className="absolute -top-1 -right-1 w-2 h-2 bg-amber-500 rounded-full" />
                    )}
                  </motion.div>
                );

                return primaryEvent ? (
                  <Link
                    key={`feb-day-${i}`}
                    href={`/calendar/${slugify(primaryEvent.title)}`}
                    title={primaryEvent.title}
                  >
                    {calendarDay}
                  </Link>
                ) : (
                  <div key={`feb-day-${i}`}>
                    {calendarDay}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-6 pt-8 border-t border-slate-100">
              {[
                { label: "Academic", color: "bg-blue-500", type: "blue" },
                { label: "Holiday", color: "bg-rose-500", type: "rose" },
                { label: "Community", color: "bg-emerald-500", type: "emerald" },
                { label: "Parent", color: "bg-orange-500", type: "orange" }
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-400">
                  <div className={`w-3 h-3 rounded-full ${item.color}`} /> {item.label}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Upcoming Events Sidebar */}
        <aside className="space-y-8">
          <div className="bg-[#1A1F2B] rounded-[3rem] p-10 text-white shadow-2xl">
            <h4 className="text-xl font-black mb-8 flex items-center gap-3">
              <FaClock className="text-blue-400" /> Upcoming
            </h4>
            
            <div className="space-y-8">
              {events.length > 0 ? events.slice(0, 4).map((event) => (
                <Link
                  href={`/calendar/${slugify(event.title)}`}
                  key={event.id}
                  className="flex gap-6 group cursor-pointer"
                >
                  <div className={`shrink-0 w-14 h-14 rounded-2xl flex flex-col items-center justify-center font-black transition-transform group-hover:scale-110 ${
                    event.type === 'blue' ? 'bg-blue-600' :
                    event.type === 'rose' ? 'bg-rose-600' :
                    event.type === 'orange' ? 'bg-orange-600' :
                    'bg-emerald-600'
                  }`}>
                    <span className="text-[10px] uppercase opacity-70">
                      {getMonthAbbr(event.date)}
                    </span>
                    <span className="text-xl">{getDayNum(event.date)}</span>
                  </div>
                  <div className="overflow-hidden">
                    <h5 className="font-black group-hover:text-blue-400 transition-colors leading-tight mb-1 truncate">
                      {event.title}
                    </h5>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                      {event.category}
                    </p>
                  </div>
                </Link>
              )) : (
                <p className="text-slate-500 text-xs font-bold italic">
                  No upcoming events scheduled.
                </p>
              )}
            </div>

            <Link href="/calendar/all">
              <button className="w-full mt-12 py-4 border-2 border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-slate-900 transition-all">
                View Full Archive
              </button>
            </Link>
          </div>

          <div className="bg-slate-50 rounded-[2.5rem] p-8 border border-slate-100">
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
              <FaFilter /> Categorical View
            </h4>
            <div className="space-y-3">
              {[
                { t: "Academic Events", i: FaGraduationCap, c: "text-blue-600", id: "1" },
                { t: "Holidays & Breaks", i: FaUmbrellaBeach, c: "text-rose-600", id: "2" },
                { t: "Arts & Community", i: FaPalette, c: "text-emerald-600", id: "3" },
                { t: "Parent Meetings", i: FaUsers, c: "text-orange-600", id: "4" }
              ].map((cat) => (
                <Link href={`/calendar/category/${cat.id}`} key={cat.id} className="block">
                  <button className="w-full flex items-center justify-between p-4 bg-white rounded-xl hover:shadow-md transition-all group text-left">
                    <div className="flex items-center gap-3">
                      <cat.i className={cat.c} />
                      <span className="text-sm font-bold text-slate-700">{cat.t}</span>
                    </div>
                    <FaChevronLeft className="text-[10px] text-slate-300 group-hover:-translate-x-1 transition-transform rotate-180" />
                  </button>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* 4. Semester Breakdown */}
      <section className="mt-32">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { term: "Fall Term", range: "Sept - Dec", color: "bg-orange-50 text-orange-600", catId: "1", items: ["Orientation", "Mid-Terms", "Winter Gala"] },
            { term: "Winter Term", range: "Jan - Mar", color: "bg-blue-50 text-blue-600", catId: "1", items: ["Project Showcase", "Staff Dev", "Spring Break"] },
            { term: "Spring Term", range: "Apr - Jun", color: "bg-emerald-50 text-emerald-600", catId: "3", items: ["Final Exams", "Arts Festival", "Graduation"] },
          ].map((term, i) => (
            <Link key={`term-${i}`} href={`/calendar/category/${term.catId}`}>
              <motion.div
                whileHover={{ y: -10 }}
                className={`${term.color} p-10 rounded-[3rem] border-2 border-current/10 h-full cursor-pointer`}
              >
                <h4 className="text-2xl font-black mb-2">{term.term}</h4>
                <p className="font-bold opacity-70 mb-8">{term.range}</p>
                <ul className="space-y-4 text-sm font-bold">
                  {term.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">✓ {item}</li>
                  ))}
                </ul>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}