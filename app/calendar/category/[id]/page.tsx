"use client";

import React, { useMemo } from 'react';
import { useParams } from 'next/navigation';
import { demoData } from '@/lib/demoData';
import Link from 'next/link';
import { 
  FaChevronLeft, FaGraduationCap, 
  FaUmbrellaBeach, FaPalette, FaUsers, FaArrowRight 
} from 'react-icons/fa';
import { motion } from 'framer-motion';

const slugify = (text: string) =>
  text.toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');

const categoryConfig: Record<string, {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  textColor: string;
}> = {
  '1': {
    title: 'Academic Events',
    description: 'All academic-related events including exams, projects, and curriculum activities',
    icon: <FaGraduationCap />,
    color: 'bg-blue-600',
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-600'
  },
  '2': {
    title: 'Holidays & Breaks',
    description: 'School holidays, staff development days, and scheduled breaks',
    icon: <FaUmbrellaBeach />,
    color: 'bg-rose-600',
    bgColor: 'bg-rose-50',
    textColor: 'text-rose-600'
  },
  '3': {
    title: 'Community Events',
    description: 'Arts festivals, sports events, and community gatherings',
    icon: <FaPalette />,
    color: 'bg-emerald-600',
    bgColor: 'bg-emerald-50',
    textColor: 'text-emerald-600'
  },
  '4': {
    title: 'Parent Meetings',
    description: 'Parent-teacher conferences, orientation sessions, and family events',
    icon: <FaUsers />,
    color: 'bg-orange-600',
    bgColor: 'bg-orange-50',
    textColor: 'text-orange-600'
  }
};

export default function CategoryPage() {
  const params = useParams();
  const id = params.id as string;

  const categoryInfo = categoryConfig[id] || categoryConfig['1'];
  const events = useMemo(() => demoData.getEventsByCatId(id), [id]);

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

  if (!id || !categoryConfig[id]) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-white">
        <h1 className="text-4xl font-black text-slate-900 mb-4">Category Not Found</h1>
        <p className="text-slate-500 mb-8 font-bold">The requested category does not exist.</p>
        <Link
          href="/calendar"
          className="inline-flex items-center gap-3 px-8 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-700 transition-colors"
        >
          <FaChevronLeft /> Back to Calendar
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Header */}
      <section className={`py-32 px-6 ${categoryInfo.bgColor} relative overflow-hidden`}>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <Link
                href="/calendar"
                className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors font-black uppercase text-[10px] tracking-widest mb-6"
              >
                <FaChevronLeft /> Back to Calendar
              </Link>
              
              <div className="flex items-center gap-4 mb-6">
                <div className={`p-4 rounded-2xl ${categoryInfo.bgColor} ${categoryInfo.textColor} bg-opacity-100`}>
                  <div className="text-2xl">
                    {categoryInfo.icon}
                  </div>
                </div>
                <span className="px-4 py-2 bg-white rounded-full text-[10px] font-black uppercase tracking-widest">
                  {events.length} Events
                </span>
              </div>
              
              <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter leading-none mb-6">
                {categoryInfo.title}
              </h1>
              <p className="text-xl text-slate-600 max-w-2xl">
                {categoryInfo.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        {events.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-6 text-slate-300">📅</div>
            <h3 className="text-2xl font-black text-slate-900 mb-4">No Events Found</h3>
            <p className="text-slate-500 mb-8">There are no events scheduled in this category.</p>
            <Link
              href="/calendar"
              className="inline-flex items-center gap-3 px-8 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-700 transition-colors"
            >
              <FaChevronLeft /> View All Events
            </Link>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-3xl font-black text-slate-900">All Events</h2>
              <span className="text-sm font-bold text-slate-500">
                Sorted by Date
              </span>
            </div>

            <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {events.map((event) => (
                <Link
                  key={event.id}
                  href={`/calendar/${slugify(event.title)}`}
                  className="group"
                >
                  <motion.div
                    whileHover={{ y: -8 }}
                    className="bg-white rounded-[2.5rem] border-2 border-slate-100 p-8 h-full hover:shadow-2xl transition-all group-hover:border-blue-500"
                  >
                    <div className="flex items-start justify-between mb-6">
                      <div className={`p-3 rounded-2xl ${
                        event.type === 'blue' ? 'bg-blue-50 text-blue-600' :
                        event.type === 'rose' ? 'bg-rose-50 text-rose-600' :
                        event.type === 'orange' ? 'bg-orange-50 text-orange-600' :
                        'bg-emerald-50 text-emerald-600'
                      }`}>
                        {event.type === 'blue' ? <FaGraduationCap /> :
                         event.type === 'rose' ? <FaUmbrellaBeach /> :
                         event.type === 'orange' ? <FaUsers /> :
                         <FaPalette />}
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                          {getMonthAbbr(event.date)}
                        </div>
                        <div className="text-3xl font-black text-slate-900">
                          {getDayNum(event.date)}
                        </div>
                      </div>
                    </div>

                    <h3 className="text-xl font-black text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-slate-500 text-sm mb-6 line-clamp-2">
                      {event.content}
                    </p>

                    <div className="flex items-center justify-between mt-auto pt-6 border-t border-slate-100">
                      <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-slate-100 text-slate-600">
                        {event.category}
                      </span>
                      <FaArrowRight className="text-slate-300 group-hover:text-blue-600 transition-colors" />
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </>
        )}

        {/* Back to Calendar */}
        <div className="mt-20 pt-12 border-t border-slate-100">
          <Link
            href="/calendar"
            className="inline-flex items-center gap-3 px-8 py-4 bg-white border-2 border-slate-100 text-slate-900 rounded-2xl font-black uppercase tracking-widest text-xs hover:border-blue-500 transition-all"
          >
            <FaChevronLeft /> Back to Full Calendar
          </Link>
        </div>
      </section>
    </div>
  );
}