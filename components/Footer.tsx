import Link from 'next/link';
import { Mail, Phone, MapPin, Rocket, HeartHandshake } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/60 bg-gradient-to-b from-white/70 to-[#eaf3ff]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div className="space-y-5">
          <div>
            <p className="font-heading text-2xl font-black text-slate-900">Nexus Elementary</p>
            <p className="mt-2 max-w-md text-sm leading-7 text-slate-600">A bright and caring elementary school where children build confidence, curiosity and friendships through joyful learning.</p>
          </div>
          <div className="grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
            <div className="flex items-start gap-3"><Mail className="mt-0.5 h-4 w-4 text-[#2f6bff]" /> admissions@nexuselementary.edu</div>
            <div className="flex items-start gap-3"><Phone className="mt-0.5 h-4 w-4 text-[#2f6bff]" /> (555) 123-4567</div>
            <div className="flex items-start gap-3 sm:col-span-2"><MapPin className="mt-0.5 h-4 w-4 text-[#2f6bff]" /> 123 Learning Avenue, Brightfield City</div>
          </div>
        </div>

        <div>
          <p className="mb-4 text-xs font-black uppercase tracking-[0.25em] text-slate-500">Explore</p>
          <div className="grid gap-3 text-sm font-bold text-slate-700">
            <Link href="/about">About the school</Link>
            <Link href="/academics">Academic life</Link>
            <Link href="/admissions">Admissions</Link>
            <Link href="/calendar">School calendar</Link>
            <Link href="/resources">Family resources</Link>
          </div>
        </div>

        <div className="play-card p-6">
          <div className="mb-4 inline-flex rounded-full bg-blue-100 p-3 text-[#2f6bff]"><Rocket className="h-5 w-5" /></div>
          <h3 className="font-heading text-xl font-black text-slate-900">Schedule a visit</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">See our classrooms, learning corners, library and creative spaces in person.</p>
          <Link href="/contact" className="mt-5 inline-flex rounded-full bg-slate-900 px-5 py-3 text-sm font-bold text-white">Book a school tour</Link>
        </div>
      </div>
      <div className="border-t border-slate-200/60">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 Nexus Elementary School. All rights reserved.</p>
          <div className="flex items-center gap-2"><HeartHandshake className="h-4 w-4 text-[#ff6fa8]" /> Made for families and growing learners.</div>
        </div>
      </div>
    </footer>
  );
}
