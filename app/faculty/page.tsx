"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaGraduationCap, FaEnvelope, FaHeart, FaStar, 
  FaLightbulb, FaQuoteLeft, FaUserCheck, FaCamera 
} from 'react-icons/fa';
import Link from 'next/link';

const faculty = [
  {
    name: "Dr. Sarah Jenkins",
    role: "School Principal",
    bio: "With 20 years in early childhood education, Dr. Sarah leads with heart and science.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    color: "bg-blue-100",
    iconColor: "text-blue-600",
    specialty: "Leadership",
    category: "Administration"
  },
  {
    name: "Mr. Thomas Miller",
    role: "Kindergarten Lead",
    bio: "Specializing in play-based learning and social development for our youngest stars.",
    image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&q=80&w=400",
    color: "bg-rose-100",
    iconColor: "text-rose-600",
    specialty: "Early Literacy",
    category: "Teaching"
  },
  {
    name: "Ms. Elena Rodriguez",
    role: "STEM Coordinator",
    bio: "Elena makes coding and robotics feel like a playground for curious minds.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400",
    color: "bg-emerald-100",
    iconColor: "text-emerald-600",
    specialty: "Robotics",
    category: "STEM"
  },
  {
    name: "Mrs. Linda Chen",
    role: "Art & Music Director",
    bio: "Fostering creativity through daily exploration of sound, color, and movement.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400",
    color: "bg-amber-100",
    iconColor: "text-amber-600",
    specialty: "Visual Arts",
    category: "Arts"
  }
];

export default function FacultyPage() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Teaching', 'STEM', 'Arts', 'Administration'];

  const filteredFaculty = filter === 'All' 
    ? faculty 
    : faculty.filter(f => f.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      
      {/* 1. Header Section */}
      <section className="text-center mb-16">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-5 py-2 bg-blue-50 text-blue-600 rounded-2xl text-[10px] font-black tracking-widest uppercase mb-6"
        >
          <FaUserCheck /> Our Certified Mentors
        </motion.div>
        <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-8 tracking-tighter italic">
          Meet the <span className="text-blue-600 uppercase not-italic">Dream</span> Team
        </h1>
      </section>

      {/* 2. THE RESTORED FAMILY PHOTO SECTION */}
      <motion.section 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="mb-24 relative group"
      >
        <div className="aspect-[21/9] w-full overflow-hidden rounded-[4rem] shadow-2xl border-8 border-white bg-slate-50 relative">
          <img 
            src="https://images.unsplash.com/photo-1524069290683-0457abfe42c3?auto=format&fit=crop&q=80&w=1200" 
            alt="SunriseNexus Faculty Team" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        {/* Scrapbook Tag */}
        <div className="absolute -bottom-6 left-12 bg-white px-8 py-4 rounded-[2rem] shadow-2xl rotate-[-2deg] border border-slate-100 flex items-center gap-3">
          <FaCamera className="text-blue-600" />
          <p className="text-sm font-black text-slate-900 uppercase tracking-tight">
            Family Photo — <span className="text-blue-600">Spring 2024</span>
          </p>
        </div>

        {/* Floating Heart */}
        <motion.div 
          animate={{ y: [0, -10, 0], rotate: [-12, -8, -12] }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="absolute -top-10 -right-6 w-24 h-24 bg-rose-500 rounded-[2.5rem] flex items-center justify-center text-white text-3xl shadow-2xl shadow-rose-200"
        >
          <FaHeart />
        </motion.div>
      </motion.section>

      {/* 3. Filtering & Grid */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
        <h2 className="text-3xl font-black text-slate-900">Explore by Specialty</h2>
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                filter === cat 
                ? 'bg-blue-600 text-white shadow-xl shadow-blue-200' 
                : 'bg-white text-slate-400 border border-slate-100 hover:border-blue-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        <AnimatePresence mode="popLayout">
          {filteredFaculty.map((member, index) => (
            <motion.div
              layout
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="group"
            >
              <div className="bg-white rounded-[3rem] p-6 shadow-kinder border border-slate-50 h-full flex flex-col relative overflow-hidden transition-all hover:shadow-2xl hover:-translate-y-2">
                <div className={`absolute top-0 right-0 w-32 h-32 ${member.color} rounded-bl-[5rem] -mr-16 -mt-16 opacity-50 group-hover:scale-110 transition-transform`} />
                
                <div className="relative aspect-square mb-8 overflow-hidden rounded-[2.5rem] z-10 shadow-lg">
                  <img src={member.image} className="w-full h-full object-cover" alt={member.name} />
                </div>

                <div className="z-10 px-2">
                  <span className={`text-[9px] font-black uppercase tracking-widest ${member.iconColor}`}>{member.specialty}</span>
                  <h3 className="text-2xl font-black text-slate-900 mt-1">{member.name}</h3>
                  <p className="text-xs font-bold text-slate-400 mb-4">{member.role}</p>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed italic mb-8">"{member.bio}"</p>
                </div>

                <div className="mt-auto pt-6 border-t border-slate-50 flex gap-2 z-10">
                  <button className="flex-1 bg-slate-900 text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 transition-colors">Contact</button>
                  <button className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-300 hover:text-rose-500 transition-colors"><FaHeart /></button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* CTA Section */}
      <section className="mt-32 p-12 bg-slate-900 rounded-[4rem] text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
           <FaStar className="absolute top-10 left-10 text-white text-4xl rotate-12" />
           <FaLightbulb className="absolute bottom-10 right-10 text-white text-4xl -rotate-12" />
        </div>
        <h2 className="text-4xl font-black text-white mb-6">Help us shape the future.</h2>
        <p className="text-slate-400 font-medium mb-10 max-w-lg mx-auto">We are always looking for passionate educators to join our growing SunriseNexus family.</p>
        <Link href="/careers" className="inline-block bg-blue-600 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:scale-105 transition-all active:scale-95 shadow-xl shadow-blue-500/20">
          Join the Team
        </Link>
      </section>
    </div>
  );
}