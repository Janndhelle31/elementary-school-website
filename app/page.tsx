"use client";

import { useState, useEffect } from 'react';
import { demoData } from '@/lib/demoData';
import AnnouncementCard from '@/components/AnnouncementCard';
import { FaSchool, FaAppleAlt, FaPalette, FaShieldAlt, FaArrowRight } from 'react-icons/fa';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function HomePage() {
  const [mounted, setMounted] = useState(false);

  // Fix: Ensure we only render dynamic data (announcements) on the client
  useEffect(() => {
    setMounted(true);
  }, []);

  const announcements = mounted ? demoData.getAllAnnouncements().slice(0, 3) : [];

  const features = [
    {
      title: "Safe Campus",
      desc: "A secure environment where children feel protected and cared for 24/7.",
      icon: FaShieldAlt,
      color: "text-emerald-600",
      bg: "bg-emerald-50"
    },
    {
      title: "Small Classes",
      desc: "12:1 student-teacher ratio ensures no child ever gets left behind.",
      icon: FaAppleAlt,
      color: "text-rose-600",
      bg: "bg-rose-50"
    },
    {
      title: "Creative Arts",
      desc: "Music, drama, and fine arts integrated into our daily learning schedule.",
      icon: FaPalette,
      color: "text-amber-600",
      bg: "bg-amber-50"
    },
    {
      title: "STEM Lab",
      desc: "Hands-on technology and science discovery for even the youngest learners.",
      icon: FaSchool,
      color: "text-indigo-600",
      bg: "bg-indigo-50"
    }
  ];

  return (
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-40">
      
      {/* 1. Hero Section: More "Joyful" Typography */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center relative pt-10"
      >
        <div className="inline-flex items-center gap-2 px-6 py-2 mb-10 text-xs font-black tracking-[0.2em] text-blue-700 uppercase bg-blue-100 rounded-full animate-fun">
          <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping" />
          Enrollment 2026 is Live
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black text-dark mb-8 leading-[0.95] tracking-tight">
          Where Big Dreams <br />
          <span className="heading-playful">Start Small</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-500 max-w-3xl mx-auto leading-relaxed font-medium mb-12">
          Sunrise Elementary is a second home where curiosity is celebrated, 
          and every small victory is a high-five moment.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
          <Link href="/admissions" className="btn-primary w-full sm:w-auto text-center min-w-[200px]">
            Start Application
          </Link>
          <Link href="/about" className="btn-secondary w-full sm:w-auto text-center min-w-[200px]">
            Virtual Tour
          </Link>
        </div>
      </motion.section>

      {/* 2. Features Grid: Using the "School Card" style from your CSS */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            whileHover={{ y: -12 }}
            className="school-card text-center group"
          >
            <div className={`w-20 h-20 mx-auto rounded-[2rem] ${feature.bg} flex items-center justify-center mb-8 rotate-6 group-hover:rotate-0 transition-transform duration-500`}>
              <feature.icon className={`w-10 h-10 ${feature.color}`} />
            </div>
            <h3 className="text-2xl font-black mb-4 text-dark">{feature.title}</h3>
            <p className="text-gray-500 leading-relaxed font-medium text-sm">{feature.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* 3. Announcements: Bulletin Board Aesthetic */}
      <section className="relative">
        {/* Playful Divider */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-px h-20 bg-dashed border-l-2 border-slate-200" />
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="text-left">
            <h2 className="text-4xl md:text-5xl font-black text-dark mb-4 leading-none">Bulletin Board</h2>
            <div className="h-2 w-24 bg-secondary rounded-full" />
          </div>
          <Link href="/news" className="group flex items-center gap-3 font-black text-primary uppercase tracking-widest text-xs">
            See all stories <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {announcements.map((announcement) => (
            <AnnouncementCard key={announcement.id} announcement={announcement} />
          ))}
        </div>
      </section>

      {/* 4. Soft CTA: For Parents */}
      <section className="bg-primary rounded-[3rem] p-12 md:p-24 text-center text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl" />
        <div className="relative z-10">
          <h2 className="text-4xl md:text-6xl font-black mb-8">Join the Sunrise Family</h2>
          <p className="text-blue-100 text-xl max-w-2xl mx-auto mb-12 font-medium">
            Schedule a visit today and see how we create a safe, engaging, and 
            innovative future for our students.
          </p>
          <Link href="/contact" className="inline-block bg-white text-primary px-12 py-5 rounded-2xl font-black text-lg hover:bg-blue-50 transition-colors shadow-xl">
            Book a School Visit
          </Link>
        </div>
      </section>

    </div>
  );
}