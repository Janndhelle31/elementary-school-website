"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  FaBookOpen, FaGraduationCap, FaChalkboardTeacher, 
  FaLaptop, FaFlask, FaPaintBrush, FaMusic, 
  FaRunning, FaArrowRight, FaStar, FaUsers,
  FaCalendarAlt, FaChartLine, FaAward,
  FaChevronRight
} from 'react-icons/fa';
import { subjectData } from '@/lib/subjectData';

export default function AcademicsPage() {
  const [activeGrade, setActiveGrade] = useState('K-2');

  const gradeLevels = [
    { id: 'K-2', name: 'Kindergarten - 2nd Grade', color: 'bg-blue-100 text-blue-600' },
    { id: '3-5', name: '3rd - 5th Grade', color: 'bg-emerald-100 text-emerald-600' },
    { id: 'special', name: 'Special Programs', color: 'bg-amber-100 text-amber-600' },
  ];

  const coreSubjects = [
    { 
      icon: <FaBookOpen />, 
      title: 'Language Arts', 
      description: 'Reading, writing, and communication skills development',
      color: 'bg-blue-50 text-blue-600 border-blue-200'
    },
    { 
      icon: <FaFlask />, 
      title: 'Mathematics', 
      description: 'Foundational math concepts and problem-solving skills',
      color: 'bg-emerald-50 text-emerald-600 border-emerald-200'
    },
    { 
      icon: <FaFlask />, 
      title: 'Science', 
      description: 'Hands-on exploration of physical, life, and earth sciences',
      color: 'bg-violet-50 text-violet-600 border-violet-200'
    },
    { 
      icon: <FaBookOpen />, 
      title: 'Social Studies', 
      description: 'Understanding communities, history, and global perspectives',
      color: 'bg-amber-50 text-amber-600 border-amber-200'
    },
  ];

  const specials = [
    { icon: <FaPaintBrush />, title: 'Visual Arts', color: 'bg-rose-50 text-rose-600' },
    { icon: <FaMusic />, title: 'Music', color: 'bg-indigo-50 text-indigo-600' },
    { icon: <FaRunning />, title: 'Physical Education', color: 'bg-green-50 text-green-600' },
    { icon: <FaLaptop />, title: 'Technology', color: 'bg-cyan-50 text-cyan-600' },
  ];

  const programs = [
    {
      title: 'Gifted & Talented',
      description: 'Accelerated learning paths for high-achieving students',
      icon: <FaStar />
    },
    {
      title: 'Learning Support',
      description: 'Individualized education plans and resource support',
      icon: <FaUsers />
    },
    {
      title: 'After School Clubs',
      description: 'Robotics, chess, drama, and more enrichment activities',
      icon: <FaCalendarAlt />
    },
  ];

  // Check if subjectData exists and has entries
  const hasSubjectData = subjectData && Object.keys(subjectData).length > 0;

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-32 px-6 bg-gradient-to-br from-blue-50 to-emerald-50 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full text-[10px] font-black uppercase tracking-widest text-blue-600 mb-6">
              <FaGraduationCap /> Academic Excellence
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter leading-none mb-6">
              Nurturing <span className="text-blue-600">Curious</span> Minds
            </h1>
            <p className="text-xl text-slate-600 mb-10">
              A comprehensive, innovative curriculum designed to inspire lifelong learning 
              and develop critical thinking skills for the 21st century.
            </p>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-white/50 to-transparent" />
      </section>

      {/* Curriculum Explorer Section */}
      {hasSubjectData && (
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="mb-16">
            <h2 className="text-4xl font-black text-slate-900 tracking-tighter mb-4">
              Explore <span className="text-blue-600">Curriculum</span> Roadmaps
            </h2>
            <p className="text-xl text-slate-500 font-medium">Click a module to explore detailed learning objectives and outcomes.</p>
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
        </section>
      )}

      {/* Grade Level Selector */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-slate-900 mb-4">Grade Level Focus</h2>
          <p className="text-slate-600 text-lg">Select a grade range to explore specific learning objectives</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-20">
          {gradeLevels.map((grade) => (
            <button
              key={grade.id}
              onClick={() => setActiveGrade(grade.id)}
              className={`px-8 py-4 rounded-2xl font-bold text-lg transition-all ${grade.color} ${
                activeGrade === grade.id ? 'ring-4 ring-offset-2 ring-current/30' : 'opacity-70 hover:opacity-100'
              }`}
            >
              {grade.name}
            </button>
          ))}
        </div>

        {/* Curriculum Content */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Core Subjects */}
          <div>
            <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
              <FaBookOpen className="text-blue-600" /> Core Subjects
            </h3>
            <div className="space-y-6">
              {coreSubjects.map((subject, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-6 rounded-2xl border-2 ${subject.color}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-white">
                      <div className="text-2xl">{subject.icon}</div>
                    </div>
                    <div>
                      <h4 className="text-xl font-black text-slate-900 mb-2">{subject.title}</h4>
                      <p className="text-slate-600">{subject.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Specials & Programs */}
          <div>
            <div className="mb-12">
              <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
                <FaPaintBrush className="text-rose-600" /> Specials
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {specials.map((special, index) => (
                  <div
                    key={index}
                    className={`p-6 rounded-2xl ${special.color} text-center`}
                  >
                    <div className="text-3xl mb-3">{special.icon}</div>
                    <h4 className="font-bold text-slate-900">{special.title}</h4>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
                <FaAward className="text-amber-600" /> Special Programs
              </h3>
              <div className="space-y-6">
                {programs.map((program, index) => (
                  <div
                    key={index}
                    className="p-6 bg-slate-50 rounded-2xl border-2 border-slate-100"
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-white text-amber-600">
                        {program.icon}
                      </div>
                      <div>
                        <h4 className="text-xl font-black text-slate-900 mb-2">{program.title}</h4>
                        <p className="text-slate-600">{program.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Assessment Section */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-4">Assessment & Progress</h2>
            <p className="text-slate-600 text-lg">Tracking growth and celebrating achievements</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: <FaChartLine />, 
                title: 'Continuous Assessment', 
                description: 'Regular formative assessments to guide instruction',
                color: 'bg-blue-100 text-blue-600'
              },
              { 
                icon: <FaChalkboardTeacher />, 
                title: 'Parent-Teacher Conferences', 
                description: 'Twice-yearly meetings to discuss student progress',
                color: 'bg-emerald-100 text-emerald-600'
              },
              { 
                icon: <FaBookOpen />, 
                title: 'Portfolio Reviews', 
                description: 'Comprehensive collections of student work',
                color: 'bg-violet-100 text-violet-600'
              },
            ].map((item, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl border-2 border-slate-100 text-center">
                <div className={`inline-flex p-4 rounded-2xl ${item.color} mb-6`}>
                  <div className="text-2xl">{item.icon}</div>
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-black text-slate-900 mb-6">
            Ready to Learn More About Our Curriculum?
          </h2>
          <p className="text-xl text-slate-600 mb-10">
            Download our complete curriculum guide or schedule a meeting with our academic team.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <button className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-blue-700 transition-colors flex items-center gap-3">
              Download Curriculum Guide <FaArrowRight />
            </button>
            <Link
              href="/contact"
              className="px-8 py-4 bg-white border-2 border-slate-200 text-slate-900 rounded-2xl font-black uppercase tracking-widest text-sm hover:border-blue-500 transition-all flex items-center gap-3"
            >
              Schedule a Tour <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}