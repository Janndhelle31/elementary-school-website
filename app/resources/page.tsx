"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  FaBook, FaUtensils, FaTshirt, 
  FaBus, FaQuestionCircle, FaDownload,
  FaArrowRight, FaCalendarAlt, FaUserGraduate,
  FaShieldAlt, FaPhoneAlt, FaHome
} from 'react-icons/fa';

export default function ResourcesPage() {
  const resourceCards = [
    {
      title: 'Student & Parent Handbook',
      description: 'Complete guide to school policies, procedures, and expectations',
      icon: <FaBook />,
      href: '/resources/handbook',
      color: 'bg-blue-50 text-blue-600 border-blue-200',
      features: ['School Policies', 'Academic Guidelines', 'Safety Protocols']
    },
    {
      title: 'Lunch Program',
      description: 'Weekly menus, meal schedules, and nutrition information',
      icon: <FaUtensils />,
      href: '/resources/lunch',
      color: 'bg-emerald-50 text-emerald-600 border-emerald-200',
      features: ['Weekly Menu', 'Meal Times', 'Payment Options']
    },
    {
      title: 'Uniform Policy',
      description: 'Dress code requirements and approved uniform items',
      icon: <FaTshirt />,
      href: '/resources/uniform',
      color: 'bg-indigo-50 text-indigo-600 border-indigo-200',
      features: ['Approved Items', 'Purchase Info', 'Seasonal Guidelines']
    },
    {
      title: 'Transportation',
      description: 'Bus schedules, routes, and safety procedures',
      icon: <FaBus />,
      href: '/resources/transportation',
      color: 'bg-amber-50 text-amber-600 border-amber-200',
      features: ['Bus Routes', 'Safety Rules', 'Late Bus Service']
    },
  ];

  const quickLinks = [
    { text: 'Academic Calendar', icon: <FaCalendarAlt />, href: '/calendar' },
    { text: 'Frequently Asked Questions', icon: <FaQuestionCircle />, href: '/faq' },
    { text: 'Contact Information', icon: <FaPhoneAlt />, href: '/contact' },
    { text: 'Parent Portal Login', icon: <FaUserGraduate />, href: '/dashboard' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/30 to-white">
      {/* Hero */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors font-black uppercase text-[10px] tracking-widest mb-8"
          >
            <FaHome /> Back to Home
          </Link>
          
          <div className="text-center max-w-4xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full text-[10px] font-black uppercase tracking-widest text-blue-600 mb-6"
            >
              <FaBook /> Essential Resources
            </motion.div>
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter leading-none mb-6">
              Everything You <br/><span className="text-blue-600">Need to Know</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10">
              Access important documents, policies, and information to support your 
              child&apos;s success at Nexus Elementary.
            </p>
          </div>
        </div>
      </section>

      {/* Resource Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8 mb-20">
          {resourceCards.map((card, index) => (
            <Link key={index} href={card.href} className="group">
              <motion.div
                whileHover={{ y: -8 }}
                className={`h-full rounded-2xl border-2 p-8 transition-all ${card.color} group-hover:shadow-2xl`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="text-3xl">{card.icon}</div>
                  <FaArrowRight className="opacity-0 group-hover:opacity-100 transition-opacity text-current" />
                </div>
                
                <h3 className="text-xl font-black text-slate-900 mb-3">{card.title}</h3>
                <p className="text-slate-600 text-sm mb-6">{card.description}</p>
                
                <div className="space-y-2">
                  {card.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-current opacity-50"></div>
                      <span className="text-slate-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </Link>
          ))}
        </div>

        {/* Quick Links & Additional Resources */}
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl border-2 border-slate-100 p-8">
              <h3 className="text-2xl font-black text-slate-900 mb-6">Additional Resources</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl">
                  <FaShieldAlt className="text-blue-600 text-xl mt-1" />
                  <div>
                    <h4 className="font-bold text-slate-900 mb-2">Safety & Security Protocols</h4>
                    <p className="text-slate-600 text-sm">
                      Comprehensive information about our safety measures, emergency procedures, 
                      and campus security protocols.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl">
                  <FaDownload className="text-emerald-600 text-xl mt-1" />
                  <div>
                    <h4 className="font-bold text-slate-900 mb-2">Downloadable Forms</h4>
                    <p className="text-slate-600 text-sm">
                      Permission slips, medical forms, field trip waivers, and other essential documents.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl">
                  <FaCalendarAlt className="text-amber-600 text-xl mt-1" />
                  <div>
                    <h4 className="font-bold text-slate-900 mb-2">Event Calendar</h4>
                    <p className="text-slate-600 text-sm">
                      Stay up-to-date with school events, parent meetings, holidays, and special activities.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links Sidebar */}
          <aside className="space-y-8">
            <div className="bg-slate-50 rounded-2xl border-2 border-slate-100 p-8">
              <h4 className="font-black text-slate-900 mb-6 text-lg">Quick Links</h4>
              <div className="space-y-3">
                {quickLinks.map((link, index) => (
                  <Link
                    key={index}
                    href={link.href}
                    className="flex items-center gap-3 p-3 bg-white hover:bg-blue-50 rounded-xl transition-all group"
                  >
                    <span className="text-blue-600">{link.icon}</span>
                    <span className="font-bold text-slate-700">{link.text}</span>
                    <span className="ml-auto text-slate-300 group-hover:text-blue-600 transition-colors">
                      →
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 rounded-2xl border-2 border-blue-100 p-8">
              <h4 className="font-black text-blue-900 mb-4">Need Help?</h4>
              <p className="text-blue-800 text-sm mb-6">
                Can&apos;t find what you&apos;re looking for? Our administrative team is here to assist you.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-blue-600 font-bold hover:underline"
              >
                Contact Support <FaArrowRight />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}