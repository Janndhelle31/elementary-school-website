"use client";

import { useMemo, useState } from 'react';
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';

const topics = [
  { q: 'How do I apply?', a: 'Start from the Admissions page. You can review requirements, key dates and request a campus visit.' },
  { q: 'What grade levels do you offer?', a: 'Nexus Elementary supports Kindergarten through Grade 6 with age-appropriate, project-based learning experiences.' },
  { q: 'Is transportation available?', a: 'Yes. Route details and service zones are available in the Family Resources section.' },
  { q: 'How can I contact the school?', a: 'Use the Contact page to request a tour, ask questions or download an inquiry summary.' },
  { q: 'Do you have a parent portal?', a: 'Yes. The demo portal gives you a sample view of parent, teacher and admin workspaces.' },
];

export default function FamilyGuide() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const answer = useMemo(() => {
    if (!query.trim()) return topics[0].a;
    const found = topics.find((t) => (t.q + ' ' + t.a).toLowerCase().includes(query.toLowerCase()));
    return found ? found.a : 'Try questions about admissions, grade levels, transportation, contact details or the school portal.';
  }, [query]);

  return (
    <div className="fixed bottom-5 right-5 z-[65]">
      {open ? (
        <div className="w-[min(92vw,360px)] overflow-hidden rounded-[30px] border border-blue-100 bg-white shadow-2xl shadow-blue-200/40">
          <div className="flex items-center justify-between bg-gradient-to-r from-[#2f6bff] to-[#5a88ff] px-5 py-4 text-white">
            <div>
              <p className="font-heading text-lg font-black">Family Guide</p>
              <p className="text-xs font-medium text-blue-100">Ask about our school experience</p>
            </div>
            <button onClick={() => setOpen(false)} className="rounded-full bg-white/15 p-2"><X className="h-4 w-4" /></button>
          </div>
          <div className="space-y-4 p-5">
            <div className="rounded-3xl bg-[#f4f8ff] p-4 text-sm leading-7 text-slate-700">{answer}</div>
            <div className="flex flex-wrap gap-2">
              {topics.slice(0, 3).map((t) => (
                <button key={t.q} onClick={() => setQuery(t.q)} className="rounded-full bg-slate-100 px-3 py-2 text-xs font-bold text-slate-600">{t.q}</button>
              ))}
            </div>
            <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white p-2 pl-4">
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Ask about admissions, grades, tours..." className="flex-1 bg-transparent text-sm outline-none" />
              <button className="rounded-full bg-slate-900 p-2 text-white"><Send className="h-4 w-4" /></button>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400"><Sparkles className="h-3 w-3" /> Interactive school helper</div>
          </div>
        </div>
      ) : (
        <button onClick={() => setOpen(true)} className="flex items-center gap-3 rounded-full bg-slate-900 px-5 py-4 text-sm font-bold text-white shadow-2xl shadow-slate-400/20">
          <MessageCircle className="h-4 w-4" /> Family guide
        </button>
      )}
    </div>
  );
}
