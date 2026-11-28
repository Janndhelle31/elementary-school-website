"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaChevronRight } from 'react-icons/fa';
import { subjectData } from '@/lib/subjectData';

export default function CurriculumPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24 bg-white">
      <div className="mb-16">
        <h1 className="text-6xl font-black text-slate-900 tracking-tighter mb-4">
          Our <span className="text-blue-600 italic">Curriculum.</span>
        </h1>
        <p className="text-xl text-slate-500 font-medium">Click a module to explore the learning roadmap.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Object.entries(subjectData).map(([id, subject]) => {
          const Icon = subject.icon;
          return (
            <Link href={`/curriculum/${id}`} key={id}>
              <motion.div 
                whileHover={{ y: -10 }}
                className={`p-10 rounded-[3.5rem] border-2 border-slate-50 bg-white hover:shadow-2xl transition-all group h-full flex flex-col`}
              >
                <div className={`w-16 h-16 rounded-2xl ${subject.bg} ${subject.color} flex items-center justify-center text-3xl mb-8 group-hover:scale-110 transition-transform`}>
                  <Icon />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">{subject.title}</h3>
                <p className="text-slate-500 font-medium mb-8 flex-1">{subject.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {subject.outcomes.slice(0, 2).map((focus: string, i: number) => (
                    <span key={i} className="px-3 py-1 bg-slate-50 text-slate-400 text-[10px] font-black uppercase rounded-full">
                      {focus}
                    </span>
                  ))}
                </div>

                <div className={`flex items-center gap-2 font-black text-xs uppercase tracking-widest ${subject.color}`}>
                  Explore Roadmap <FaChevronRight className="group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}