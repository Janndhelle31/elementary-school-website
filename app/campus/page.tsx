"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FaLeaf, FaWind, FaBasketballBall, FaMicrochip, FaBookReader, FaPaintBrush } from 'react-icons/fa';

const facilities = [
  {
    title: "Eco-Tech Lab",
    icon: FaMicrochip,
    desc: "A hybrid space for robotics and hydroponic gardening, teaching kids the link between nature and tech.",
    color: "bg-emerald-500",
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "The Glass Library",
    icon: FaBookReader,
    desc: "Floor-to-ceiling windows and 10,000+ titles create a sun-drenched sanctuary for young readers.",
    color: "bg-blue-500",
    img: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Olympic Junior Arena",
    icon: FaBasketballBall,
    desc: "Multi-sport courts and a climbing wall designed specifically for primary-aged motor skill development.",
    color: "bg-orange-500",
    img: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Skylight Art Studio",
    icon: FaPaintBrush,
    desc: "An open-air inspired studio where mess is encouraged and creativity has no ceiling.",
    color: "bg-purple-500",
    img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800"
  }
];

export default function CampusPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* 1. Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover"
            alt="Campus Aerial View"
          />
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]" />
        </div>
        
        <div className="relative z-10 text-center px-6">
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-8xl font-black text-white tracking-tighter"
          >
            Built for <span className="text-blue-400 italic">Wonder.</span>
          </motion.h1>
          <p className="text-white/80 mt-6 text-xl max-w-2xl mx-auto font-medium">
            Explore 12 acres of award-winning architecture designed to spark curiosity at every corner.
          </p>
        </div>
      </section>

      {/* 2. Campus Highlights Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
              World-Class <br/>Environments
            </h2>
          </div>
          <p className="text-slate-500 font-medium max-w-md">
            Our campus isn't just a building; it's a third teacher. Every space is intentional, safe, and inspiring.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {facilities.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative h-96 rounded-[3rem] overflow-hidden mb-6 shadow-2xl">
                <img 
                  src={f.img} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  alt={f.title}
                />
                <div className="absolute top-6 left-6">
                  <div className={`${f.color} w-12 h-12 rounded-2xl flex items-center justify-center text-white text-xl shadow-lg`}>
                    <f.icon />
                  </div>
                </div>
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-2">{f.title}</h3>
              <p className="text-slate-500 font-medium leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. The "Healthy Campus" Banner */}
      <section className="bg-slate-50 py-20 px-6">
        <div className="max-w-7xl mx-auto bg-white border-2 border-slate-100 rounded-[4rem] p-10 md:p-20 shadow-sm flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <div className="flex items-center gap-2 text-emerald-500 font-black text-xs uppercase tracking-[0.3em] mb-4">
              <FaLeaf /> Sustainable Living
            </div>
            <h2 className="text-4xl font-black text-slate-900 mb-6 italic">A Carbon-Neutral <br/>Education</h2>
            <p className="text-slate-500 font-medium mb-8">
              Nexus is 100% powered by solar energy. We believe that teaching kids to care for the world starts with the building they learn in.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-500"><FaWind /></div>
                <span className="font-bold text-sm">HEPA Filtration</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-500"><FaLeaf /></div>
                <span className="font-bold text-sm">Zero Plastic</span>
              </div>
            </div>
          </div>
          <div className="flex-1 w-full h-80 bg-slate-100 rounded-[3rem] overflow-hidden">
             <img 
              src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=800" 
              className="w-full h-full object-cover"
              alt="Nature on campus"
            />
          </div>
        </div>
      </section>
    </div>
  );
}