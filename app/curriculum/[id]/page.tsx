"use client";

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  FaArrowLeft, FaCheckCircle, FaLightbulb, 
  FaShieldAlt, FaRocket, FaUsers, FaRunning, FaFlask 
} from 'react-icons/fa';
import Link from 'next/link';
import { subjectData } from '@/lib/subjectData';

export default function SubjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const subject = subjectData[id];

  if (!subject) return <div className="p-20 text-center font-black">Subject Not Found.</div>;

  const Icon = subject.icon;
  // Calculate module number (e.g., Math is 02)
  const moduleNumber = (Object.keys(subjectData).indexOf(id) + 1).toString().padStart(2, '0');

  return (
    <div className="min-h-screen bg-white">
      {/* 1. Hero Header */}
      <section className={`${subject.bg} pt-32 pb-24 px-6 relative overflow-hidden`}>
        <div className="max-w-6xl mx-auto relative z-10">
          <button 
            onClick={() => router.back()}
            className="group flex items-center gap-3 text-slate-400 font-black text-[10px] uppercase tracking-[0.2em] mb-12 hover:text-slate-900 transition-colors"
          >
            <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" /> Back to Curriculum
          </button>

          <div className="flex flex-col md:flex-row gap-16 items-start">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className={`w-32 h-32 rounded-[3rem] bg-white shadow-2xl flex items-center justify-center text-5xl ${subject.color} shrink-0`}>
              <Icon />
            </motion.div>
            
            <div className="flex-1">
              <div className={`inline-block px-4 py-1 rounded-full ${subject.bg} ${subject.color} text-[10px] font-black uppercase tracking-widest mb-4 border border-current/20`}>
                Nexus Module {moduleNumber}
              </div>
              <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-8 tracking-tighter leading-none">
                {subject.title}
              </h1>
              <p className="text-2xl text-slate-500 font-medium leading-relaxed max-w-3xl italic">
                "{subject.description}"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Roadmap Section */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-20">
            <div className="lg:col-span-2 space-y-16">
              <div>
                <h3 className="text-3xl font-black text-slate-900 mb-12 flex items-center gap-4 uppercase tracking-tighter">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-500 text-lg"><FaLightbulb /></div>
                  The Roadmap
                </h3>
                
                <div className="space-y-8">
                  {subject.modules.map((mod: any, i: number) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      className="group flex gap-8 p-10 bg-white rounded-[3.5rem] border-2 border-slate-50 hover:border-blue-100 transition-all"
                    >
                      <div className={`w-14 h-14 rounded-2xl ${subject.bg} ${subject.color} flex items-center justify-center font-black text-xl shrink-0 shadow-inner`}>
                        0{i + 1}
                      </div>
                      <div>
                        <h4 className="font-black text-2xl text-slate-900 mb-3">{mod.name}</h4>
                        <p className="text-slate-500 font-medium leading-relaxed text-lg">{mod.detail}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Outcomes */}
              <div className="p-12 bg-slate-900 rounded-[4rem] text-white">
                <h4 className="text-2xl font-black mb-10 flex items-center gap-3">
                  <FaRocket className="text-blue-400" /> Key Outcomes
                </h4>
                <div className="grid md:grid-cols-3 gap-8">
                  {subject.outcomes.map((outcome: string, idx: number) => (
                    <div key={idx} className="space-y-4">
                      <FaCheckCircle className="text-emerald-400 text-2xl" />
                      <p className="font-black text-lg leading-tight uppercase tracking-tight">{outcome}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-10">
              <div className="bg-white rounded-[3.5rem] p-12 border-2 border-slate-100 shadow-xl sticky top-32">
                <h4 className="text-xl font-black text-slate-900 mb-8 pb-4 border-b border-slate-50 uppercase tracking-widest flex items-center gap-2">
                  <FaShieldAlt className={`text-blue-600`} /> Module Facts
                </h4>
                <div className="space-y-8 mb-12">
                   {[
                    { l: "Target Ages", v: "5 - 12 Years", i: FaUsers },
                    { l: "Frequency", v: "4 Weekly Sessions", i: FaRunning },
                    { l: "Primary Method", v: "Project-Based", i: FaFlask },
                  ].map((fact, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400"><fact.i /></div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{fact.l}</p>
                        <p className="font-black text-slate-900">{fact.v}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link href="/admissions" className={`block text-center py-5 ${subject.accent} text-white rounded-[2rem] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-xl`}>
                  Enroll Student
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}