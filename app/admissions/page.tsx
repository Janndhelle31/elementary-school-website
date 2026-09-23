'use client';

import { useState } from 'react';
import { 
  FaCheckCircle, FaStar, FaChild, FaUserFriends, 
  FaClipboardList, FaFileAlt, FaCalendarAlt, FaShieldAlt 
} from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

export default function AdmissionsPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    studentName: '',
    birthDate: '',
    gradeLevel: '',
    parentName: '',
    parentEmail: '',
    parentPhone: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const gradeLevels = ['Kindergarten', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      
      {/* 1. Dynamic Hero Section */}
      <section className="text-center mb-20">
        <motion.div 
          initial={{ scale: 0, rotate: -10 }} 
          animate={{ scale: 1, rotate: 6 }} 
          className="inline-block p-4 bg-amber-100 rounded-3xl mb-6 shadow-lg shadow-amber-200/50"
        >
          <FaStar className="w-8 h-8 text-amber-500" />
        </motion.div>
        <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tight">
          Start Your <span className="text-blue-600 italic">Journey</span>
        </h1>
        <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed">
          The path to discovery begins here. Join a community where curiosity is celebrated and every child finds their voice.
        </p>
      </section>

      <div className="grid lg:grid-cols-3 gap-16">
        
        {/* 2. Form Column (Spans 2) */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-emerald-50 border-4 border-dashed border-emerald-200 rounded-[3.5rem] p-16 text-center"
              >
                <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center text-white text-4xl mx-auto mb-8 shadow-xl shadow-emerald-200">
                  <FaCheckCircle />
                </div>
                <h2 className="text-4xl font-black text-slate-900 mb-4">Application Received!</h2>
                <p className="text-slate-600 font-medium mb-10 max-w-md mx-auto">
                  Our admissions officers are reviewing your application. Expect a welcome call within 48 hours to schedule your campus tour.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="px-10 py-4 bg-slate-900 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-800 transition-all"
                >
                  Apply for a Sibling
                </button>
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-[3.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 p-8 md:p-14"
              >
                <form onSubmit={handleSubmit} className="space-y-12">
                  
                  {/* Student Info */}
                  <div className="space-y-8">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 text-xl"><FaChild /></div>
                      <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Student Details</h3>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Legal Full Name</label>
                        <input name="studentName" required className="form-input-custom" placeholder="e.g. Alex Rivera" onChange={handleChange} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Date of Birth</label>
                        <input type="date" name="birthDate" required className="form-input-custom" onChange={handleChange} />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Desired Grade Level</label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {gradeLevels.map((grade) => (
                          <label key={grade} className={`
                            flex items-center justify-center py-4 rounded-2xl border-2 font-black text-xs cursor-pointer transition-all
                            ${formData.gradeLevel === grade ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-slate-100 text-slate-400 hover:border-slate-200'}
                          `}>
                            <input type="radio" name="gradeLevel" value={grade} className="hidden" onChange={handleChange} />
                            {grade}
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  <hr className="border-slate-100" />

                  {/* Guardian Info */}
                  <div className="space-y-8">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-rose-100 rounded-2xl flex items-center justify-center text-rose-600 text-xl"><FaUserFriends /></div>
                      <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Guardian Details</h3>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <input name="parentName" placeholder="Parent/Guardian Name" required className="form-input-custom" onChange={handleChange} />
                      <input type="email" name="parentEmail" placeholder="Email Address" required className="form-input-custom" onChange={handleChange} />
                    </div>
                  </div>

                  <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 rounded-[2rem] font-black text-lg shadow-xl shadow-blue-200 transition-all active:scale-[0.98]">
                    Launch Application 🚀
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 3. Sidebar Information */}
        <div className="space-y-10">
          {/* Checklist */}
          <div className="bg-slate-900 text-white rounded-[3rem] p-10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full -mr-16 -mt-16 blur-3xl" />
            <h4 className="text-xl font-black mb-8 flex items-center gap-3">
              <FaFileAlt className="text-blue-400" /> Document Kit
            </h4>
            <ul className="space-y-6">
              {[
                { t: 'Birth Certificate', d: 'Original or certified copy' },
                { t: 'Immunization Records', d: 'Updated digital records' },
                { t: 'Academic Reports', d: 'From previous 2 years' },
                { t: 'Parent Identification', d: 'Valid Passport or ID' }
              ].map((item, i) => (
                <li key={i} className="flex gap-4">
                  <div className="mt-1 w-2 h-2 bg-blue-500 rounded-full shrink-0" />
                  <div>
                    <p className="font-black text-sm">{item.t}</p>
                    <p className="text-xs text-slate-400">{item.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick FAQ */}
          <div className="bg-amber-50 rounded-[3rem] p-10 border-2 border-amber-100">
            <h4 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-3">
              <FaCalendarAlt className="text-amber-500" /> Key Dates
            </h4>
            <div className="space-y-6">
              <div className="border-l-4 border-amber-200 pl-4">
                <p className="text-[10px] font-black text-amber-600 uppercase">March 15</p>
                <p className="text-sm font-bold text-slate-800">Early Bird Deadline</p>
              </div>
              <div className="border-l-4 border-amber-200 pl-4">
                <p className="text-[10px] font-black text-amber-600 uppercase">April 02</p>
                <p className="text-sm font-bold text-slate-800">Open House Tour</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Process Timeline */}
      <div className="mt-40">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-black text-slate-900 mb-4">The Nexus Pathway</h2>
          <p className="text-slate-500 font-medium tracking-wide italic">"Four simple steps to join our family"</p>
        </div>
        
        <div className="grid md:grid-cols-4 gap-12 relative">
          <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-slate-100 -z-10" />
          {[
            { s: '01', t: 'Online Form', d: 'Submit basic info here' },
            { s: '02', t: 'Discovery Call', d: 'A quick talk about goals' },
            { s: '03', t: 'The Tour', d: 'Visit our campus in person' },
            { s: '04', t: 'Welcome!', d: 'Receive your student ID' },
          ].map((item, i) => (
            <div key={i} className="text-center group">
              <div className="w-24 h-24 bg-white border-2 border-slate-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:border-blue-500 group-hover:text-blue-600 transition-all font-black text-2xl text-slate-300">
                {item.s}
              </div>
              <h5 className="font-black text-lg text-slate-900 mb-2">{item.t}</h5>
              <p className="text-sm text-slate-500 font-medium px-4">{item.d}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}