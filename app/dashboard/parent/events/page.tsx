"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendarPlus, FaMapMarkerAlt, FaClock, FaBus, FaBirthdayCake } from 'react-icons/fa';

export default function EventsPage() {
  const events = [
    {
      title: "Spring Field Trip",
      date: "March 15",
      time: "08:30 AM",
      location: "City Science Center",
      type: "Excursion",
      icon: <FaBus />,
      color: "bg-blue-500",
      description: "Leo needs to bring a packed lunch and wear his school spirit shirt."
    },
    {
      title: "Class 4-B Pizza Party",
      date: "March 20",
      time: "12:00 PM",
      location: "Classroom 102",
      type: "Celebration",
      icon: <FaBirthdayCake />,
      color: "bg-rose-500",
      description: "Celebrating the end of the reading challenge! No lunch needed."
    }
  ];

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto">
      <header className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900">School Calendar</h1>
          <p className="text-slate-500 font-medium">Never miss a moment in Leo's journey.</p>
        </div>
        <button className="flex items-center gap-2 bg-white border-2 border-slate-100 px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest text-slate-600 hover:border-rose-200 hover:text-rose-500 transition-all shadow-sm">
          <FaCalendarPlus /> Sync to Google
        </button>
      </header>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Events Feed */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Upcoming Events</h3>
          
          {events.map((event, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-[3rem] p-8 shadow-kinder border border-rose-50 group hover:border-rose-200 transition-all"
            >
              <div className="flex flex-col md:flex-row gap-6">
                <div className={`${event.color} w-20 h-20 rounded-[2rem] flex flex-col items-center justify-center text-white shrink-0 shadow-lg shadow-blue-100`}>
                  <span className="text-xs font-black uppercase">{event.date.split(' ')[0]}</span>
                  <span className="text-2xl font-black">{event.date.split(' ')[1]}</span>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-[10px] font-black uppercase px-3 py-1 bg-slate-100 text-slate-500 rounded-lg tracking-wider">
                      {event.type}
                    </span>
                    <h4 className="text-xl font-black text-slate-900">{event.title}</h4>
                  </div>
                  <p className="text-slate-500 text-sm mb-6 leading-relaxed">
                    {event.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-6 text-xs font-bold text-slate-400">
                    <div className="flex items-center gap-2">
                      <FaClock className="text-rose-400" /> {event.time}
                    </div>
                    <div className="flex items-center gap-2">
                      <FaMapMarkerAlt className="text-rose-400" /> {event.location}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Right Sidebar: Important Dates */}
        <div className="space-y-6">
          <div className="bg-slate-900 rounded-[3rem] p-8 text-white shadow-xl relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-lg font-black mb-6">School Closures</h3>
              <div className="space-y-6">
                {[
                  { label: 'Spring Break', dates: 'Apr 04 - Apr 12' },
                  { label: 'Staff Training', dates: 'May 18' },
                ].map((item, i) => (
                  <div key={i} className="border-l-2 border-rose-500 pl-4">
                    <p className="font-black text-sm">{item.label}</p>
                    <p className="text-xs text-slate-400 mt-1">{item.dates}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-rose-500/10 rounded-full blur-2xl" />
          </div>

          <div className="bg-rose-50 rounded-[3rem] p-8 border border-rose-100">
            <h3 className="text-sm font-black text-rose-500 uppercase tracking-widest mb-4 text-center">Reminders</h3>
            <ul className="space-y-4 text-xs font-medium text-slate-600">
              <li className="flex gap-3">
                <span className="text-rose-500">•</span>
                Return permission slip for the Science Center trip.
              </li>
              <li className="flex gap-3">
                <span className="text-rose-500">•</span>
                Library books due every Thursday.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}