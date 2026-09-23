"use client";

import React, { useMemo } from 'react';
import Link from 'next/link';
import { demoData } from '@/lib/demoData';
import { FaChevronLeft, FaCalendarAlt, FaFilter } from 'react-icons/fa';
import { motion } from 'framer-motion';

const slugify = (text: string) =>
  text.toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');

export default function AllEventsPage() {
  const events = useMemo(() => demoData.getAllCalendarEvents(), []);

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    } catch {
      return dateStr;
    }
  };

  const groupByMonth = () => {
    const groups: Record<string, typeof events> = {};
    
    events.forEach(event => {
      const date = new Date(event.date);
      const monthYear = date.toLocaleString('default', { 
        month: 'long', 
        year: 'numeric' 
      });
      
      if (!groups[monthYear]) {
        groups[monthYear] = [];
      }
      groups[monthYear].push(event);
    });
    
    return groups;
  };

  const eventGroups = groupByMonth();

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <Link
              href="/calendar"
              className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors font-black uppercase text-[10px] tracking-widest mb-6"
            >
              <FaChevronLeft /> Back to Calendar
            </Link>
            
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter leading-none mb-6">
              Event Archive
            </h1>
            <p className="text-xl text-slate-600">
              Complete academic schedule for the 2025-26 school year
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-black">
              {events.length} Total Events
            </div>
          </div>
        </div>

        {/* Events by Month */}
        <div className="space-y-20">
          {Object.entries(eventGroups).map(([monthYear, monthEvents]) => (
            <section key={monthYear} className="scroll-mt-20">
              <div className="sticky top-0 bg-white py-6 z-10 border-b border-slate-100 mb-8">
                <h2 className="text-3xl font-black text-slate-900 flex items-center gap-3">
                  <FaCalendarAlt className="text-blue-600" />
                  {monthYear}
                  <span className="text-sm font-normal text-slate-400">
                    ({monthEvents.length} events)
                  </span>
                </h2>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {monthEvents.map((event) => (
                  <Link
                    key={event.id}
                    href={`/calendar/${slugify(event.title)}`}
                    className="group"
                  >
                    <motion.div
                      whileHover={{ x: 4 }}
                      className="p-6 border-2 border-slate-100 rounded-2xl hover:border-blue-500 hover:shadow-lg transition-all"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`w-3 h-3 rounded-full ${
                          event.type === 'blue' ? 'bg-blue-600' :
                          event.type === 'rose' ? 'bg-rose-600' :
                          event.type === 'orange' ? 'bg-orange-600' :
                          'bg-emerald-600'
                        }`} />
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                          {event.category}
                        </span>
                      </div>
                      
                      <h3 className="font-black text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {event.title}
                      </h3>
                      
                      <p className="text-sm text-slate-500 mb-4">
                        {formatDate(event.date)}
                      </p>
                      
                      <p className="text-sm text-slate-600 line-clamp-2">
                        {event.content}
                      </p>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Categories Summary */}
        <div className="mt-32 pt-20 border-t border-slate-100">
          <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
            <FaFilter /> Browse by Category
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { id: '1', title: 'Academic', count: demoData.getEventsByCatId('1').length, color: 'bg-blue-600' },
              { id: '2', title: 'Holiday', count: demoData.getEventsByCatId('2').length, color: 'bg-rose-600' },
              { id: '3', title: 'Community', count: demoData.getEventsByCatId('3').length, color: 'bg-emerald-600' },
              { id: '4', title: 'Parent', count: demoData.getEventsByCatId('4').length, color: 'bg-orange-600' },
            ].map((cat) => (
              <Link
                key={cat.id}
                href={`/calendar/category/${cat.id}`}
                className="block"
              >
                <div className="p-8 bg-slate-50 rounded-2xl border-2 border-slate-100 hover:border-slate-300 transition-all group">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl ${cat.color} flex items-center justify-center text-white font-black`}>
                      {cat.count}
                    </div>
                  </div>
                  <h4 className="font-black text-slate-900 text-xl mb-2">{cat.title}</h4>
                  <p className="text-sm text-slate-500">View all events in this category</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}