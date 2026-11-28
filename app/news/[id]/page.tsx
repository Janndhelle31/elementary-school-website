"use client";

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { FaArrowLeft, FaCalendarAlt, FaTag, FaShareAlt, FaQuoteLeft } from 'react-icons/fa';
import Link from 'next/link';
import { getArticleById } from '@/lib/newsData';

export default function ArticleDetail() {
  const { id } = useParams();
  const router = useRouter();
  const article = getArticleById(id as string);

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fcfcfd]">
        <div className="text-center">
          <h1 className="text-4xl font-black mb-4">Story Not Found</h1>
          <Link href="/news" className="text-blue-600 font-bold uppercase tracking-widest text-xs">
            Return to Newsroom
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#fcfcfd] min-h-screen pb-24">
      {/* NAVIGATION */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <button 
            onClick={() => router.back()}
            className="group flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-blue-600 transition-colors"
          >
            <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" /> Back to Stories
          </button>
          <div className="flex gap-4">
            <FaShareAlt className="text-slate-300 hover:text-blue-600 cursor-pointer transition-colors" />
          </div>
        </div>
      </nav>

      {/* HEADER */}
      <header className="max-w-5xl mx-auto px-6 pt-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest">
            {article.category}
          </span>
          <h1 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tighter leading-[0.95] mt-6">
            {article.title}
          </h1>
          <div className="flex items-center gap-6 pt-6 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
            <span className="flex items-center gap-2"><FaCalendarAlt className="text-blue-500" /> {article.date}</span>
            <span className="flex items-center gap-2"><FaTag className="text-blue-500" /> Academic Feature</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-12 rounded-[3rem] overflow-hidden shadow-2xl aspect-video md:aspect-[21/9] bg-slate-200"
        >
          <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
        </motion.div>
      </header>

      {/* CONTENT */}
      <main className="max-w-3xl mx-auto px-6 mt-16 md:mt-24">
        <article className="prose prose-slate prose-lg max-w-none">
          {article.content ? (
            article.content.split('\n').map((paragraph, i) => (
              <p key={i} className="text-slate-600 text-lg md:text-xl leading-relaxed mb-8 font-medium">
                {paragraph.trim()}
              </p>
            ))
          ) : (
            <p className="text-slate-500 italic">No further content available for this story.</p>
          )}

          {/* Dynamic Quote based on Category */}
          <div className="my-16 p-10 bg-slate-900 rounded-[2.5rem] relative overflow-hidden">
            <FaQuoteLeft className="absolute top-6 right-8 text-white/10 text-6xl" />
            <p className="text-white text-2xl font-bold italic leading-snug relative z-10">
              "Witnessing the sparks of curiosity in our students is the true highlight of the {article.title}."
            </p>
            <p className="text-blue-400 text-[10px] font-black uppercase tracking-widest mt-6">
              — {article.author || "Campus Reporter"}
            </p>
          </div>
        </article>

        {/* AUTHOR BYLINE */}
        {article.author && (
          <div className="mt-20 pt-10 border-t border-slate-100 flex items-center gap-6">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg">
              {article.author.charAt(0)}
            </div>
            <div>
              <p className="text-slate-900 font-black uppercase text-xs tracking-widest">{article.author}</p>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">{article.role}</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}