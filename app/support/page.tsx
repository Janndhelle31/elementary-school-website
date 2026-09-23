"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaLifeRing, FaEnvelope, FaQuestionCircle, FaComments, 
  FaArrowRight, FaChevronDown, FaShieldAlt, FaClock,
  FaUserAlt, FaPaperPlane
} from 'react-icons/fa';

const faqs = [
  {
    q: "How do I report a student absence?",
    a: "You can report absences via the Nexus Parent App or by emailing our attendance office directly before 8:30 AM."
  },
  {
    q: "Where can I find the monthly lunch menu?",
    a: "The digital menu is updated every last Friday of the month under the 'Campus Life' tab in your portal."
  },
  {
    q: "How do I reset my parent portal password?",
    a: "Click 'Forgot Password' on the login screen, or contact our IT desk at the email provided below."
  }
];

export default function SupportPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      
      {/* 1. Hero Header */}
      <section className="mb-24">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-rose-50 text-rose-600 rounded-full text-[10px] font-black tracking-widest uppercase mb-6"
        >
          <FaLifeRing className="animate-spin-slow" /> Support Concierge
        </motion.div>
        <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter leading-none mb-8">
          How can we <br/><span className="text-blue-600 italic">help today?</span>
        </h1>
        <p className="text-xl text-slate-500 font-medium max-w-2xl leading-relaxed">
          Whether you have a question about enrollment, billing, or your child's daily schedule, our team is here to ensure your SunriseNexus experience is seamless.
        </p>
      </section>

      <div className="grid lg:grid-cols-3 gap-16">
        
        {/* 2. Contact & Form Column */}
        <div className="lg:col-span-2 space-y-12">
          <section className="bg-white rounded-[3.5rem] p-8 md:p-12 border-2 border-slate-50 shadow-xl">
            <h2 className="text-3xl font-black text-slate-900 mb-8 flex items-center gap-4">
              <FaComments className="text-blue-600" /> Send a Message
            </h2>
            
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Full Name</label>
                  <input type="text" placeholder="Jane Doe" className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-500 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Relationship</label>
                  <select className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-500 transition-all appearance-none">
                    <option>Parent / Guardian</option>
                    <option>Prospective Parent</option>
                    <option>Alumni</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Inquiry Category</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {['Admissions', 'Billing', 'Technical', 'General'].map(cat => (
                    <button key={cat} type="button" className="py-3 rounded-xl border-2 border-slate-100 text-[10px] font-black uppercase hover:border-blue-500 hover:text-blue-600 transition-all">
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Your Message</label>
                <textarea rows={5} placeholder="How can our team assist you?" className="w-full bg-slate-50 border-none rounded-[2rem] px-6 py-4 focus:ring-2 focus:ring-blue-500 transition-all"></textarea>
              </div>

              <button className="w-full bg-blue-600 text-white py-6 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-4 hover:bg-slate-900 transition-all shadow-xl shadow-blue-200 group">
                Submit Inquiry <FaPaperPlane className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </section>

          {/* Quick FAQ Accordion */}
          <section>
            <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
              <FaQuestionCircle className="text-amber-500" /> Common Questions
            </h3>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-white rounded-3xl border border-slate-100 overflow-hidden transition-all hover:border-blue-100">
                  <button 
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full px-8 py-6 flex items-center justify-between text-left"
                  >
                    <span className="font-bold text-slate-900">{faq.q}</span>
                    <FaChevronDown className={`text-slate-300 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        className="px-8 pb-6 text-slate-500 font-medium leading-relaxed"
                      >
                        {faq.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* 3. Sidebar Info */}
        <aside className="space-y-8">
          {/* Direct Email Card */}
          <div className="bg-[#1A1F2B] text-white rounded-[3rem] p-10 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 p-6 opacity-10 text-6xl"><FaEnvelope /></div>
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-blue-400 mb-6">Direct Line</h4>
            <p className="text-sm text-slate-400 mb-2 font-bold uppercase tracking-widest">Office Email</p>
            <a href="mailto:larkacer.nexus@gmail.com" className="text-xl md:text-2xl font-black break-words hover:text-blue-400 transition-colors">
              larkacer.nexus@gmail.com
            </a>
            
            <div className="mt-12 pt-12 border-t border-white/10 space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-blue-400"><FaClock /></div>
                <div>
                  <p className="text-[10px] font-black text-slate-500 uppercase">Response Time</p>
                  <p className="font-bold text-sm">Within 24 Hours</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-blue-400"><FaShieldAlt /></div>
                <div>
                  <p className="text-[10px] font-black text-slate-500 uppercase">Secure Hub</p>
                  <p className="font-bold text-sm">Encrypted Communication</p>
                </div>
              </div>
            </div>
          </div>

          {/* Emergency Card */}
          <div className="bg-rose-50 border-2 border-rose-100 rounded-[3rem] p-10">
            <h4 className="text-rose-600 font-black uppercase text-xs tracking-widest mb-4">Immediate Assistance</h4>
            <p className="text-slate-900 font-bold text-lg mb-6 leading-tight">For urgent medical or security matters, please call our 24/7 campus line.</p>
            <button className="w-full py-4 bg-rose-600 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-rose-700 transition-all shadow-lg shadow-rose-200">
              Call Campus Desk
            </button>
          </div>

          {/* Social Proof / Support Stats */}
          <div className="p-8 text-center">
             <div className="flex justify-center -space-x-3 mb-6">
               {[1,2,3,4].map(i => (
                 <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-slate-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" />
                 </div>
               ))}
             </div>
             <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
               <span className="text-slate-900">400+ Parents</span> supported <br/> this semester
             </p>
          </div>
        </aside>
      </div>

      {/* 4. Footer Help Links */}
      <section className="mt-32 pt-20 border-t border-slate-100">
        <div className="grid md:grid-cols-3 gap-12">
          {[
            { t: "Student Handbook", d: "Download our 2026 guidelines.", i: FaShieldAlt },
            { t: "Technical Portal", d: "Issues with your parent login?", i: FaUserAlt },
            { t: "Campus Map", d: "Find your way around our grounds.", i: FaArrowRight }
          ].map((link, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all mb-6">
                <link.i />
              </div>
              <h5 className="font-black text-slate-900 text-lg mb-2">{link.t}</h5>
              <p className="text-slate-500 font-medium text-sm">{link.d}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}