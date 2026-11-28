"use client";

import { useMemo, useState } from 'react';
import { Clock3, Mail, MapPin, Phone, Send } from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const preview = useMemo(() => `To: Nexus Elementary\nFrom: ${name || '[Parent name]'}\nEmail: ${email || '[Parent email]'}\n\nMessage:\n${message || '[Type your question here]'}`,[name, email, message]);

  const download = () => {
    const blob = new Blob([preview], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nexus-contact-inquiry.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <p className="kid-badge bg-pink-100 text-pink-600">Contact & campus visits</p>
          <h1 className="mt-5 font-heading text-5xl font-black text-slate-900">Talk with the school and plan your next step.</h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">Families can use this page to prepare inquiries, book school visits and understand when the campus team is available.</p>
          <div className="mt-8 space-y-4">
            {[
              [Phone, '(555) 123-4567', 'Main office'],
              [Mail, 'admissions@nexuselementary.edu', 'Admissions inbox'],
              [MapPin, '123 Learning Avenue, Brightfield City', 'Campus address'],
              [Clock3, 'Mon–Fri • 8:00 AM–4:30 PM', 'Office hours'],
            ].map(([Icon, title, caption]) => (
              <div key={title as string} className="play-card flex items-start gap-4 p-5">
                <div className="rounded-2xl bg-blue-100 p-3 text-[#2f6bff]"><Icon className="h-5 w-5" /></div>
                <div>
                  <p className="font-bold text-slate-900">{title as string}</p>
                  <p className="text-sm text-slate-500">{caption as string}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="play-card-3d p-8 sm:p-10">
          <h2 className="font-heading text-3xl font-black text-slate-900">Prepare an inquiry</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">Instead of a fake submit button, this page lets parents prepare and download a clean inquiry note they can actually use.</p>
          <div className="mt-6 space-y-4">
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" placeholder="Parent or guardian name" />
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" placeholder="Email address" />
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={6} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" placeholder="Ask about admissions, tuition, school tours or grade levels" />
            <button onClick={download} className="kid-button kid-button-primary w-full justify-center"><Send className="h-4 w-4" />Download inquiry note</button>
          </div>
          <div className="mt-6 rounded-[28px] bg-slate-50 p-5">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-500">Preview</p>
            <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-7 text-slate-600">{preview}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
