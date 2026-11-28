"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  FaBook, FaDownload, FaPrint, FaSearch,
  FaArrowLeft, FaSchool, FaUserGraduate,
  FaExclamationTriangle, FaBell, FaQuestionCircle,
  FaCalendar, FaPencilAlt, FaShieldAlt
} from 'react-icons/fa';

export default function HandbookPage() {
  const sections = [
    {
      title: 'School Policies',
      items: [
        'Attendance & Tardiness',
        'Dress Code & Uniform',
        'Behavior Expectations',
        'Electronic Device Policy',
        'Bullying Prevention',
      ],
      icon: <FaSchool />,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      title: 'Academic Guidelines',
      items: [
        'Grading System',
        'Homework Policy',
        'Assessment Schedule',
        'Academic Honesty',
        'Special Accommodations',
      ],
      icon: <FaUserGraduate />,
      color: 'bg-emerald-100 text-emerald-600'
    },
    {
      title: 'Safety & Security',
      items: [
        'Emergency Procedures',
        'Visitors Policy',
        'Health & Wellness',
        'Transportation Safety',
        'Campus Security',
      ],
      icon: <FaShieldAlt />,
      color: 'bg-amber-100 text-amber-600'
    },
  ];

  const quickLinks = [
    { text: 'Download PDF Version', icon: <FaDownload />, href: '#' },
    { text: 'Print Handbook', icon: <FaPrint />, href: '#' },
    { text: 'Search Handbook', icon: <FaSearch />, href: '#' },
    { text: 'Request Changes', icon: <FaPencilAlt />, href: '#' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-32 px-6 bg-gradient-to-br from-blue-600 to-blue-800 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <Link
            href="/resources"
            className="inline-flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity font-black uppercase text-[10px] tracking-widest mb-8"
          >
            <FaArrowLeft /> Back to Resources
          </Link>
          
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
                <FaBook /> Official Document
              </div>
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none mb-6">
                Student & Parent <br/>Handbook
              </h1>
              <p className="text-xl text-blue-100 max-w-3xl">
                Your comprehensive guide to Nexus Elementary policies, procedures, and expectations for the 2025-2026 academic year.
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20">
              <div className="text-center">
                <div className="text-4xl font-black mb-2">2025-2026</div>
                <div className="text-sm uppercase tracking-widest opacity-70">Current Edition</div>
                <div className="mt-6 text-xs text-blue-200">Last Updated: August 15, 2025</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="mb-12">
              <h2 className="text-3xl font-black text-slate-900 mb-6">Handbook Contents</h2>
              <p className="text-slate-600 text-lg mb-8">
                This handbook provides essential information about our school&apos;s mission, policies, and expectations. 
                Please review it carefully and keep it for reference throughout the school year.
              </p>
            </div>

            <div className="space-y-8">
              {sections.map((section, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl border-2 border-slate-100 p-8"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`p-4 rounded-xl ${section.color}`}>
                      <div className="text-2xl">{section.icon}</div>
                    </div>
                    <h3 className="text-2xl font-black text-slate-900">{section.title}</h3>
                  </div>
                  
                  <ul className="space-y-3">
                    {section.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-center gap-3 text-slate-700">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            {/* Important Notice */}
            <div className="mt-12 p-8 bg-amber-50 border-2 border-amber-200 rounded-2xl">
              <div className="flex items-start gap-4">
                <FaExclamationTriangle className="text-amber-600 text-2xl mt-1" />
                <div>
                  <h4 className="text-xl font-black text-amber-900 mb-2">Important Notice</h4>
                  <p className="text-amber-800">
                    All parents and guardians are required to acknowledge receipt and understanding 
                    of this handbook through the Parent Portal by September 15, 2025.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            <div className="bg-white rounded-2xl border-2 border-slate-100 p-8">
              <h4 className="font-black text-slate-900 mb-6 text-lg">Quick Actions</h4>
              <div className="space-y-4">
                {quickLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    className="flex items-center justify-between p-4 bg-slate-50 hover:bg-blue-50 rounded-xl transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-blue-600">{link.icon}</span>
                      <span className="font-bold text-slate-700">{link.text}</span>
                    </div>
                    <div className="text-slate-300 group-hover:text-blue-600 transition-colors">
                      →
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 rounded-2xl border-2 border-blue-100 p-8">
              <h4 className="font-black text-blue-900 mb-4">Need Help?</h4>
              <p className="text-blue-800 text-sm mb-6">
                Have questions about the handbook? Contact our administrative office.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-blue-600 font-bold hover:underline"
              >
                <FaQuestionCircle /> Contact Support
              </Link>
            </div>

            <div className="bg-slate-50 rounded-2xl border-2 border-slate-100 p-8">
              <h4 className="font-black text-slate-900 mb-4">Related Resources</h4>
              <div className="space-y-3">
                <Link href="/resources/uniform" className="block text-slate-600 hover:text-blue-600 transition-colors">
                  → Uniform Policy Details
                </Link>
                <Link href="/resources/transportation" className="block text-slate-600 hover:text-blue-600 transition-colors">
                  → Transportation Schedule
                </Link>
                <Link href="/calendar" className="block text-slate-600 hover:text-blue-600 transition-colors">
                  → Academic Calendar
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}