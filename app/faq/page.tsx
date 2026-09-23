"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  FaArrowLeft, FaQuestionCircle, FaSearch,
  FaGraduationCap, FaDollarSign, FaCalendarAlt,
  FaUserFriends, FaShieldAlt, FaUtensils,
  FaBus, FaTshirt, FaChevronDown, FaChevronUp,
  FaHome
} from 'react-icons/fa';

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState('general');
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'general', title: 'General', icon: <FaQuestionCircle />, color: 'bg-blue-100 text-blue-600' },
    { id: 'academic', title: 'Academic', icon: <FaGraduationCap />, color: 'bg-emerald-100 text-emerald-600' },
    { id: 'financial', title: 'Financial', icon: <FaDollarSign />, color: 'bg-amber-100 text-amber-600' },
    { id: 'safety', title: 'Safety', icon: <FaShieldAlt />, color: 'bg-rose-100 text-rose-600' },
    { id: 'services', title: 'Services', icon: <FaUserFriends />, color: 'bg-violet-100 text-violet-600' },
  ];

  const faqItems = {
    general: [
      {
        question: 'What are the school hours?',
        answer: 'Regular school hours are 8:30 AM to 3:30 PM. Morning drop-off begins at 8:00 AM, and afternoon dismissal starts at 3:30 PM.',
        tags: ['hours', 'schedule']
      },
      {
        question: 'How do I report my child\'s absence?',
        answer: 'Please call the attendance line at (555) 123-4567 before 9:00 AM, or submit an absence through the Parent Portal.',
        tags: ['attendance', 'absence']
      },
      {
        question: 'What is the procedure for early dismissal?',
        answer: 'Send a note with your child in the morning or call the office. The person picking up must show ID at the main office.',
        tags: ['dismissal', 'early']
      },
      {
        question: 'How can I schedule a parent-teacher conference?',
        answer: 'Conferences can be scheduled through the Parent Portal or by contacting the teacher directly via email.',
        tags: ['conference', 'teacher']
      },
    ],
    academic: [
      {
        question: 'What is the homework policy?',
        answer: 'Homework is assigned Monday-Thursday, with approximately 10 minutes per grade level (e.g., 30 minutes for 3rd grade).',
        tags: ['homework', 'policy']
      },
      {
        question: 'How are grades reported?',
        answer: 'Report cards are issued quarterly. Progress reports are available mid-quarter on the Parent Portal.',
        tags: ['grades', 'reporting']
      },
      {
        question: 'What special programs are available?',
        answer: 'We offer gifted education, learning support, ESL, and various enrichment programs. Contact the office for specific information.',
        tags: ['programs', 'special']
      },
    ],
    financial: [
      {
        question: 'What are the tuition payment options?',
        answer: 'We offer monthly, quarterly, and annual payment plans. Automatic payments can be set up through the Parent Portal.',
        tags: ['tuition', 'payment']
      },
      {
        question: 'Is financial aid available?',
        answer: 'Yes, need-based financial aid is available. Applications are due by March 1 for the following school year.',
        tags: ['financial aid', 'assistance']
      },
      {
        question: 'What does tuition include?',
        answer: 'Tuition includes all academic materials, technology fees, and basic school supplies. Uniforms, lunches, and field trips are additional.',
        tags: ['tuition', 'inclusions']
      },
    ],
    safety: [
      {
        question: 'What security measures are in place?',
        answer: 'We have secured entryways, surveillance cameras, regular safety drills, and a school resource officer on campus.',
        tags: ['security', 'safety']
      },
      {
        question: 'How are medications handled?',
        answer: 'All medications must be stored in the health office with proper documentation from a physician.',
        tags: ['medication', 'health']
      },
      {
        question: 'What is the bullying prevention policy?',
        answer: 'We have a zero-tolerance policy for bullying. All reports are investigated immediately by the administration.',
        tags: ['bullying', 'behavior']
      },
    ],
    services: [
      {
        question: 'What is the lunch program cost?',
        answer: 'School lunch costs $3.50 per meal. Free and reduced lunch applications are available online.',
        tags: ['lunch', 'cost']
      },
      {
        question: 'What are the bus transportation fees?',
        answer: 'Bus transportation is $500 per year or $50 per month. Sibling discounts and financial aid are available.',
        tags: ['bus', 'transportation']
      },
      {
        question: 'Is before/after school care available?',
        answer: 'Yes, we offer extended care from 7:00 AM to 6:00 PM for an additional fee.',
        tags: ['extended care', 'childcare']
      },
    ],
  };

  const toggleItem = (category: string, index: number) => {
    const key = `${category}-${index}`;
    setOpenItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const filteredItems = Object.entries(faqItems).flatMap(([category, items]) =>
    items.filter(item =>
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    )
  );

  const currentItems = searchQuery ? filteredItems : faqItems[activeCategory as keyof typeof faqItems];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-32 px-6 bg-gradient-to-br from-slate-800 to-slate-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity font-black uppercase text-[10px] tracking-widest mb-8"
          >
            <FaArrowLeft /> Back to Home
          </Link>
          
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
              <FaQuestionCircle /> Help Center
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none mb-6">
              Frequently Asked <br/>Questions
            </h1>
            <p className="text-xl text-slate-300 mb-10">
              Quick answers to the most common questions about Nexus Elementary. 
              Can&apos;t find what you need? Contact our office for assistance.
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400">
                <FaSearch />
              </div>
              <input
                type="text"
                placeholder="Search questions or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Categories Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <h3 className="text-lg font-black text-slate-900 mb-6">Categories</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => {
                      setActiveCategory(category.id);
                      setSearchQuery('');
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all text-left ${
                      activeCategory === category.id && !searchQuery
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <span className={activeCategory === category.id && !searchQuery ? 'text-white' : category.color.split(' ')[1]}>
                      {category.icon}
                    </span>
                    {category.title}
                  </button>
                ))}
              </div>

              {/* Quick Links */}
              <div className="mt-12 p-6 bg-slate-50 rounded-2xl border-2 border-slate-100">
                <h4 className="font-black text-slate-900 mb-4">Popular Resources</h4>
                <div className="space-y-3">
                  <Link href="/calendar" className="block text-slate-600 hover:text-blue-600 transition-colors">
                    → Academic Calendar
                  </Link>
                  <Link href="/resources/handbook" className="block text-slate-600 hover:text-blue-600 transition-colors">
                    → Student Handbook
                  </Link>
                  <Link href="/resources/uniform" className="block text-slate-600 hover:text-blue-600 transition-colors">
                    → Uniform Policy
                  </Link>
                  <Link href="/resources/transportation" className="block text-slate-600 hover:text-blue-600 transition-colors">
                    → Bus Schedule
                  </Link>
                  <Link href="/contact" className="block text-slate-600 hover:text-blue-600 transition-colors">
                    → Contact Office
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Items */}
          <div className="lg:col-span-3">
            {searchQuery && (
              <div className="mb-8 p-4 bg-blue-50 rounded-xl">
                <p className="text-blue-800">
                  Showing results for: <span className="font-bold">&quot;{searchQuery}&quot;</span>
                  <button
                    onClick={() => setSearchQuery('')}
                    className="ml-4 text-blue-600 hover:text-blue-800 font-bold"
                  >
                    Clear search
                  </button>
                </p>
              </div>
            )}

            <div className="space-y-6">
              {currentItems.length > 0 ? (
                currentItems.map((item, index) => {
                  const key = `${activeCategory}-${index}`;
                  const isOpen = openItems[key] || false;
                  
                  return (
                    <div
                      key={key}
                      className="bg-white rounded-2xl border-2 border-slate-100 overflow-hidden"
                    >
                      <button
                        onClick={() => toggleItem(activeCategory, index)}
                        className="w-full p-6 text-left flex justify-between items-center hover:bg-slate-50 transition-colors"
                      >
                        <div className="flex-1">
                          <h3 className="text-xl font-black text-slate-900 mb-2">{item.question}</h3>
                          <div className="flex flex-wrap gap-2">
                            {item.tags.map((tag, tagIndex) => (
                              <span
                                key={tagIndex}
                                className="px-2 py-1 bg-slate-100 text-slate-600 rounded-full text-xs"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="ml-4 text-slate-400">
                          {isOpen ? <FaChevronUp /> : <FaChevronDown />}
                        </div>
                      </button>
                      
                      {isOpen && (
                        <div className="px-6 pb-6">
                          <div className="pt-4 border-t border-slate-100">
                            <p className="text-slate-600">{item.answer}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-12">
                  <FaQuestionCircle className="text-4xl text-slate-300 mx-auto mb-4" />
                  <h3 className="text-xl font-black text-slate-900 mb-2">No matches found</h3>
                  <p className="text-slate-600">Try different keywords or browse the categories.</p>
                </div>
              )}
            </div>

            {/* Still Have Questions? */}
            <div className="mt-16 p-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl text-white">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div>
                  <h3 className="text-2xl font-black mb-3">Still have questions?</h3>
                  <p className="text-blue-100">
                    Our administrative team is here to help. Contact us directly for personalized assistance.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="px-8 py-4 bg-white text-blue-600 rounded-xl font-black uppercase tracking-widest text-sm hover:bg-slate-100 transition-colors whitespace-nowrap"
                >
                  Contact Support
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}