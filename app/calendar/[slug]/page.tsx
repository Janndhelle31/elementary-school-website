"use client";

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { demoData } from '@/lib/demoData';
import Link from 'next/link';
import { FaChevronLeft, FaCalendarDay, FaMapMarkerAlt, FaShareAlt, FaBell } from 'react-icons/fa';
import { motion } from 'framer-motion';

// Helper function - consistent with calendar page
const slugify = (text: string) =>
  text.toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');

export default function EventDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  
  const [event, setEvent] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [relatedEvents, setRelatedEvents] = useState<any[]>([]);

  useEffect(() => {
    // Find the event by matching the slugified title
    const allEvents = demoData.getAllCalendarEvents();
    const foundEvent = allEvents.find(e => slugify(e.title) === slug);
    
    if (foundEvent) {
      setEvent(foundEvent);
      // Find related events (same category)
      const related = allEvents
        .filter(e => e.category === foundEvent.category && e.id !== foundEvent.id)
        .slice(0, 3);
      setRelatedEvents(related);
    }
    
    setIsLoading(false);
  }, [slug]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-white">
        <div className="max-w-md">
          <h1 className="text-4xl font-black text-slate-900 mb-4">Event Not Found</h1>
          <p className="text-slate-500 mb-8 font-bold">
            The academic schedule has been updated or this link is expired.
          </p>
          <Link
            href="/calendar"
            className="inline-flex items-center gap-3 px-8 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-700 transition-colors"
          >
            <FaChevronLeft /> Return to Calendar
          </Link>
        </div>
      </div>
    );
  }

  const getTypeClasses = (type: string) => {
    switch (type) {
      case 'blue': return 'bg-blue-600';
      case 'rose': return 'bg-rose-600';
      case 'orange': return 'bg-orange-600';
      default: return 'bg-emerald-600';
    }
  };

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric'
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Header */}
      <section className={`py-32 px-6 ${getTypeClasses(event.type)} text-white relative overflow-hidden`}>
        <div className="max-w-5xl mx-auto relative z-10">
          <Link
            href="/calendar"
            className="inline-flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity font-black uppercase text-[10px] tracking-widest mb-12"
          >
            <FaChevronLeft /> Back to Schedule
          </Link>
          
          <div className="inline-block px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
            {event.category} Event
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none mb-8">
            {event.title}
          </h1>

          <div className="flex flex-wrap gap-8 items-center text-sm font-bold">
            <div className="flex items-center gap-3">
              <FaCalendarDay className="opacity-50" />
              {formatDate(event.date)}
            </div>
            <div className="flex items-center gap-3">
              <FaMapMarkerAlt className="opacity-50" />
              Main Campus / Grand Hall
            </div>
          </div>
        </div>
        
        {/* Abstract Background Decoration */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 translate-x-32" />
      </section>

      {/* Content Section */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-3 gap-20">
          
          {/* Main Info */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-black text-slate-900 mb-6">Event Description</h2>
            <p className="text-xl text-slate-500 leading-relaxed font-medium mb-10">
              {event.content || "Join us for this important milestone in the academic year. Students and faculty are expected to participate in the scheduled activities."}
            </p>
            
            <div className="p-10 bg-slate-50 rounded-[3rem] border-2 border-slate-100 mb-12">
              <h4 className="font-black text-slate-900 mb-4 uppercase text-xs tracking-widest">Key Highlights</h4>
              <ul className="space-y-4 font-bold text-slate-600">
                <li className="flex items-start gap-3">
                  <span className="text-blue-600">•</span>
                  <span className="italic">"Opening ceremony and guest keynote."</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600">•</span>
                  <span className="italic">"Interactive sessions and workshops."</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600">•</span>
                  <span className="italic">"Networking luncheon for parents and staff."</span>
                </li>
              </ul>
            </div>

            {/* Related Events */}
            {relatedEvents.length > 0 && (
              <div className="mt-12">
                <h3 className="text-2xl font-black text-slate-900 mb-6">Related Events</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {relatedEvents.map((relatedEvent) => (
                    <Link
                      key={relatedEvent.id}
                      href={`/calendar/${slugify(relatedEvent.title)}`}
                      className="p-6 bg-white border-2 border-slate-100 rounded-2xl hover:border-blue-500 transition-all"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`w-3 h-3 rounded-full ${
                          relatedEvent.type === 'blue' ? 'bg-blue-600' :
                          relatedEvent.type === 'rose' ? 'bg-rose-600' :
                          relatedEvent.type === 'orange' ? 'bg-orange-600' :
                          'bg-emerald-600'
                        }`} />
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                          {relatedEvent.category}
                        </span>
                      </div>
                      <h4 className="font-bold text-slate-900 mb-2">{relatedEvent.title}</h4>
                      <p className="text-sm text-slate-500">{formatDate(relatedEvent.date)}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Sidebar */}
          <aside className="space-y-6">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-6 bg-slate-900 text-white rounded-[2rem] font-black uppercase text-xs tracking-widest flex items-center justify-center gap-3 shadow-2xl hover:bg-slate-800 transition-colors"
              onClick={() => alert(`Reminder set for "${event.title}" on ${formatDate(event.date)}`)}
            >
              <FaBell /> Set Reminder
            </motion.button>
            
            <button
              className="w-full py-6 bg-white border-2 border-slate-100 text-slate-900 rounded-[2rem] font-black uppercase text-xs tracking-widest flex items-center justify-center gap-3 hover:border-blue-500 transition-all"
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                alert('Event link copied to clipboard!');
              }}
            >
              <FaShareAlt /> Share Event
            </button>

            <div className="p-8 border-2 border-slate-50 rounded-[2.5rem] mt-10">
              <h4 className="font-black text-slate-900 mb-4 text-sm">Need Help?</h4>
              <p className="text-xs text-slate-400 font-bold leading-relaxed mb-6">
                Contact the administrative office if you have questions regarding this event&apos;s schedule.
              </p>
              <Link
                href="/contact"
                className="text-blue-600 font-black uppercase text-[10px] tracking-widest hover:underline inline-flex items-center gap-2"
              >
                Contact Office <FaChevronLeft className="rotate-180" />
              </Link>
            </div>

            <div className="p-8 bg-blue-50 border-2 border-blue-100 rounded-[2.5rem]">
              <h4 className="font-black text-blue-900 mb-4 text-sm">Event Details</h4>
              <dl className="space-y-3">
                <div>
                  <dt className="text-[10px] font-black uppercase tracking-widest text-blue-400">Time</dt>
                  <dd className="font-bold text-blue-900">9:00 AM - 3:00 PM</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-black uppercase tracking-widest text-blue-400">Audience</dt>
                  <dd className="font-bold text-blue-900">Students & Parents</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-black uppercase tracking-widest text-blue-400">Dress Code</dt>
                  <dd className="font-bold text-blue-900">Business Casual</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}