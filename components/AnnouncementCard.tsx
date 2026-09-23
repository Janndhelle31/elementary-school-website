"use client"; // Required because of the state check

import { useState, useEffect } from 'react';

interface AnnouncementCardProps {
  announcement: {
    id: string;
    title: string;
    content: string;
    date: string;
    author: string;
    category: string;
    priority: 'low' | 'medium' | 'high';
  };
}

export default function AnnouncementCard({ announcement }: AnnouncementCardProps) {
  const [mounted, setMounted] = useState(false);

  // Fix: Hydration mismatch happens because server and client generate different text
  // This ensures the content only shows when the browser has taken over.
  useEffect(() => {
    setMounted(true);
  }, []);

  const priorityColors = {
    low: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300',
    medium: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300',
    high: 'bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300',
  };

  if (!mounted) {
    // Return a skeleton or an empty version so the server/client match initially
    return <div className="bg-white rounded-[2rem] h-48 animate-pulse shadow-sm" />;
  }

  return (
    <div className="group bg-white dark:bg-gray-800 rounded-[2rem] border-2 border-slate-100 dark:border-gray-700 p-7 hover:border-primary/30 hover:shadow-xl transition-all duration-300">
      <div className="flex flex-col gap-3 mb-5">
        <div className="flex justify-between items-center">
          <div className="flex gap-2">
            <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${priorityColors[announcement.priority]}`}>
              {announcement.priority}
            </span>
            <span className="px-4 py-1.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full text-[10px] font-black uppercase tracking-widest">
              {announcement.category}
            </span>
          </div>
          <span className="text-xs font-bold text-gray-400">
             {/* Date fix: Using local date safely inside mounted check */}
            {new Date(announcement.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
          </span>
        </div>
      </div>
      
      <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-3 group-hover:text-primary transition-colors">
        {announcement.title}
      </h3>
      
      <p className="text-gray-500 dark:text-gray-400 mb-6 line-clamp-2 leading-relaxed font-medium">
        {announcement.content}
      </p>

      <div className="pt-5 border-t border-dashed border-slate-100 dark:border-gray-700 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-500">
            {announcement.author[0]}
          </div>
          <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{announcement.author}</span>
        </div>
        
        {announcement.id.startsWith('TEMP_') && (
          <span className="px-2 py-1 bg-orange-50 text-orange-600 rounded text-[10px] font-bold">DRAFT</span>
        )}
      </div>
    </div>
  );
}