"use client";

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaRegNewspaper, FaCalendarAlt, FaArrowRight, 
  FaBullhorn, FaQuoteLeft, FaCamera, FaSearch, FaTimes, FaInbox
} from 'react-icons/fa';
import Link from 'next/link';

// Import our new data records
import { newsArticles, notices, snapshotImages } from '@/lib/newsData';

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const categories = ['All', 'Campus Life', 'Academic', 'Events', 'Announcements'];

  const filteredNews = useMemo(() => {
    return newsArticles.filter(article => {
      const matchesCategory = activeCategory === 'All' || article.category === activeCategory;
      const matchesSearch = 
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Find featured article regardless of search/filter for the hero spot
  const featured = newsArticles.find(n => n.featured);

  return (
    <div className="bg-[#fcfcfd] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        
        {/* --- HEADER --- */}
        <section className="mb-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-3xl">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-3 text-blue-600 font-black text-[10px] uppercase tracking-[0.3em] mb-6 bg-blue-50 px-4 py-2 rounded-full"
              >
                <FaRegNewspaper className="text-sm" /> The Nexus Journal
              </motion.div>
              <h1 className="text-6xl md:text-9xl font-black text-slate-900 tracking-tighter leading-[0.85]">
                Stories & <br/><span className="text-blue-600 italic">Updates.</span>
              </h1>
            </div>

            <div className="relative w-full lg:w-96 group">
              <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
              <input 
                type="text"
                placeholder="Search stories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-14 pr-12 py-5 bg-white border border-slate-200 rounded-[2rem] focus:outline-none focus:ring-4 focus:ring-blue-50 transition-all font-bold text-slate-700 shadow-sm"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-5 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-rose-500 transition-colors">
                  <FaTimes />
                </button>
              )}
            </div>
          </div>
        </section>

        <div className="grid lg:grid-cols-4 gap-12">
          {/* --- MAIN CONTENT --- */}
          <div className="lg:col-span-3 space-y-12">
            
            {/* Featured Section (Visible only when not searching/filtering specific categories) */}
            {featured && activeCategory === 'All' && !searchQuery && (
              <motion.section 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative group cursor-pointer overflow-hidden rounded-[3rem] md:rounded-[4rem] shadow-2xl bg-slate-900 h-[400px] md:h-[600px]"
              >
                <img 
                  src={featured.image} 
                  alt={featured.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 md:p-16 text-white max-w-4xl z-10">
                  <span className="px-5 py-2 bg-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 inline-block">Featured Story</span>
                  <h2 className="text-4xl md:text-7xl font-black mb-8 leading-[0.9] tracking-tighter">{featured.title}</h2>
                  <Link href={`/news/${featured.id}`} className="inline-flex items-center gap-4 font-black uppercase tracking-widest text-[10px] bg-white text-slate-900 px-10 py-5 rounded-2xl hover:bg-blue-600 hover:text-white transition-all shadow-xl active:scale-95">
                    Read Full Feature <FaArrowRight />
                  </Link>
                </div>
              </motion.section>
            )}

            {/* Sticky Filters */}
            <div className="sticky top-6 z-40">
              <div className="flex flex-wrap items-center gap-2 bg-white/80 backdrop-blur-xl p-2 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.15em] transition-all ${
                      activeCategory === cat ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* News Feed Grid */}
            <div className="grid md:grid-cols-2 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredNews.length > 0 ? (
                  filteredNews.map((article, idx) => (
                    <motion.article
                      layout
                      key={article.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                      className="flex flex-col group bg-white rounded-[2.5rem] p-4 border border-slate-100 hover:border-blue-100 hover:shadow-2xl hover:shadow-blue-500/5 transition-all"
                    >
                      <div className="relative aspect-video rounded-[2rem] overflow-hidden mb-8 shadow-inner bg-slate-100">
                        <img 
                          src={article.image} 
                          alt={article.title} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute top-4 left-4 w-10 h-10 bg-white/95 backdrop-blur rounded-xl flex items-center justify-center text-blue-600 shadow-lg text-sm">
                          <article.icon />
                        </div>
                      </div>

                      <div className="flex flex-col flex-grow px-4 pb-4">
                        <div className="flex items-center gap-4 text-[9px] font-black text-slate-400 uppercase tracking-widest mb-4">
                          <span className="flex items-center gap-1.5"><FaCalendarAlt className="text-blue-500" /> {article.date}</span>
                        </div>
                        <h3 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-blue-600 transition-colors leading-tight">
                          {article.title}
                        </h3>
                        <p className="text-slate-500 font-medium text-sm leading-relaxed mb-8 line-clamp-3">
                          {article.excerpt}
                        </p>
                        <div className="mt-auto pt-6 border-t border-slate-50">
                          <Link href={`/news/${article.id}`} className="inline-flex items-center gap-2 font-black text-[10px] uppercase tracking-widest text-slate-900 group-hover:text-blue-600 transition-all">
                            Keep Reading <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                          </Link>
                        </div>
                      </div>
                    </motion.article>
                  ))
                ) : (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="col-span-full py-20 text-center bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
                    <FaInbox className="mx-auto text-4xl text-slate-200 mb-4" />
                    <p className="text-slate-500 font-bold">No articles found matching your search.</p>
                    <button onClick={() => {setActiveCategory('All'); setSearchQuery('');}} className="mt-4 text-blue-600 font-black uppercase text-[10px] tracking-widest hover:underline">
                      Clear Search
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* --- SIDEBAR --- */}
          <aside className="space-y-8">
            {/* Noticeboard */}
            <div className="bg-slate-900 rounded-[3rem] p-8 text-white relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 p-4 opacity-5 text-8xl rotate-12 -mr-4"><FaBullhorn /></div>
              <h4 className="text-xs font-black mb-10 flex items-center gap-3 uppercase tracking-widest">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                </span>
                Noticeboard
              </h4>
              <div className="space-y-8">
                {notices.map((notice, i) => (
                  <div key={i} className="group cursor-pointer">
                    <span className="text-[8px] font-black uppercase tracking-widest text-blue-400 mb-2 block group-hover:text-white transition-colors">{notice.type}</span>
                    <p className="text-sm font-semibold text-slate-300 leading-snug group-hover:text-white transition-colors">{notice.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Inspiration Quote */}
            <div className="bg-blue-600 rounded-[3rem] p-8 text-white shadow-xl shadow-blue-200 relative overflow-hidden">
              <FaQuoteLeft className="text-blue-400/30 text-5xl absolute top-8 right-8" />
              <p className="text-lg font-bold italic mb-8 relative z-10 leading-relaxed">
                "Education is not the filling of a pail, but the lighting of a fire."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-500 rounded-2xl flex items-center justify-center font-black text-xl">W</div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest">W.B. Yeats</p>
                  <p className="text-[8px] text-blue-200 font-bold uppercase tracking-widest">Inspiration</p>
                </div>
              </div>
            </div>

            {/* Snapshot Gallery */}
            <div className="bg-white rounded-[2.5rem] p-6 border border-slate-100 shadow-sm">
               <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest flex items-center gap-2 mb-6">
                 <FaCamera className="text-blue-600" /> Snapshots
               </h4>
               <div className="grid grid-cols-2 gap-3">
                 {snapshotImages.map((src, i) => (
                   <div key={i} className="aspect-square bg-slate-100 rounded-2xl overflow-hidden group cursor-pointer">
                     <img src={src} alt="Campus" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110" />
                   </div>
                 ))}
               </div>
            </div>
          </aside>
        </div>

        {/* --- FOOTER --- */}
        <section className="mt-32 md:mt-48 relative">
          <div className="bg-blue-600 rounded-[3rem] md:rounded-[5rem] p-12 md:p-24 text-white text-center overflow-hidden shadow-2xl shadow-blue-200">
            <div className="relative z-10">
              <h2 className="text-4xl md:text-7xl font-black mb-8 tracking-tighter">Stay in the <span className="italic text-blue-100">loop.</span></h2>
              <p className="text-blue-50 text-lg font-medium max-w-xl mx-auto mb-12 opacity-90">Get weekly adventures and campus updates delivered straight to your inbox.</p>
              <form className="max-w-lg mx-auto flex flex-col sm:flex-row gap-4">
                <input type="email" placeholder="Enter your email" className="flex-1 bg-white/10 border-2 border-white/20 rounded-2xl px-8 py-5 text-white placeholder:text-blue-100 focus:outline-none focus:border-white focus:bg-white/20 transition-all font-bold" />
                <button className="bg-white text-blue-600 px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all shadow-xl">Subscribe</button>
              </form>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}