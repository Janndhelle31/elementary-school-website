"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Bus, FlaskConical, Music4, ShieldCheck, Sparkles, Stars, Users, CalendarDays } from 'lucide-react';

const highlights = [
  { title: 'Safe and caring environment', text: 'A campus culture built on kindness, security and confidence.', icon: ShieldCheck, accent: 'bg-blue-100 text-blue-600' },
  { title: 'Creative, joyful learning', text: 'Hands-on projects, reading corners, arts and discovery stations.', icon: Sparkles, accent: 'bg-pink-100 text-pink-500' },
  { title: 'Strong family connection', text: 'Parents stay informed through transparent communication and clear pathways.', icon: Users, accent: 'bg-emerald-100 text-emerald-600' },
];

const pathways = [
  { label: 'Literacy Studio', desc: 'Storytelling, reading confidence and writing workshops.', icon: BookOpen, color: 'from-[#2f6bff] to-[#5d8cff]' },
  { label: 'Discovery Lab', desc: 'Elementary science, experiments and curiosity-led exploration.', icon: FlaskConical, color: 'from-[#38c88f] to-[#6cdba9]' },
  { label: 'Music & Arts', desc: 'Creative expression through rhythm, painting and performance.', icon: Music4, color: 'from-[#ff6fa8] to-[#ff95bd]' },
  { label: 'School Life', desc: 'Clubs, events, student support and everyday routines.', icon: CalendarDays, color: 'from-[#ffbf3f] to-[#ffd46a]' },
];

const stats = [
  ['Kinder to Grade 6', 'Growing learning journey'],
  ['12:1', 'Average student-teacher ratio'],
  ['Weekly tours', 'Open for family visits'],
  ['Project-based', 'Modern classroom approach'],
];

function FloatingScene() {
  return (
    <div className="mini-3d-stack relative mx-auto w-full max-w-[520px]">
      <div className="play-card-3d relative z-20 overflow-hidden p-6 sm:p-7" style={{ transform: 'rotate(-4deg)' }}>
        <div className="mb-4 flex items-center justify-between">
          <span className="kid-badge bg-blue-100 text-blue-700">inside our classrooms</span>
          <Stars className="h-5 w-5 text-[#ffbf3f]" />
        </div>
        <div className="grid gap-4 md:grid-cols-[1.2fr_.95fr]">
          <div className="rounded-[24px] bg-gradient-to-br from-[#dff0ff] to-white p-5">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-slate-500">Reading nook</p>
            <div className="mt-4 flex items-end gap-3">
              <div className="h-20 w-16 rounded-t-[22px] rounded-b-[12px] bg-[#2f6bff] shadow-lg shadow-blue-200" />
              <div className="h-28 w-24 rounded-[26px] bg-white ring-1 ring-blue-100 shadow-lg" />
              <div className="h-16 w-16 rounded-[18px] bg-[#ffbf3f] shadow-lg shadow-amber-100" />
            </div>
          </div>
          <div className="space-y-4">
            <div className="rounded-[24px] bg-gradient-to-br from-[#fff1d0] to-white p-5">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-slate-500">Science table</p>
              <div className="mt-4 flex items-end gap-2">
                <div className="h-14 w-14 rounded-t-full rounded-b-[14px] bg-[#38c88f]" />
                <div className="h-20 w-12 rounded-t-[24px] rounded-b-[14px] bg-[#8ed8ff]" />
                <div className="h-12 w-10 rounded-t-[18px] rounded-b-[12px] bg-[#ff6fa8]" />
              </div>
            </div>
            <div className="rounded-[24px] bg-gradient-to-br from-[#fbe3ef] to-white p-5">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-slate-500">Creative corner</p>
              <div className="mt-3 flex gap-2">
                {['#2f6bff', '#ff6fa8', '#38c88f', '#ffbf3f'].map((c) => (
                  <div key={c} className="h-10 flex-1 rounded-2xl" style={{ background: c }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="play-card absolute inset-x-6 -bottom-7 z-10 h-[88%] rounded-[32px] border border-blue-100 bg-white/50" />
      <div className="play-card absolute inset-x-12 -bottom-14 z-0 h-[82%] rounded-[32px] border border-blue-100 bg-white/40" />
    </div>
  );
}

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="hero-bubble left-[7%] top-24 h-16 w-16 bg-[#ffbf3f]/45" />
        <div className="hero-bubble right-[14%] top-40 h-10 w-10 bg-[#ff6fa8]/45" />
        <div className="hero-bubble bottom-24 left-[18%] h-20 w-20 bg-[#38c88f]/35" />
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:px-8 lg:py-24">
          <div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-black uppercase tracking-[0.25em] text-[#2f6bff] shadow-sm ring-1 ring-blue-100">
              <Sparkles className="h-4 w-4" /> Elementary school experience
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .05 }} className="mt-6 max-w-2xl font-heading text-5xl font-black leading-[0.95] text-slate-900 sm:text-6xl lg:text-7xl">
              A school that feels <span className="text-[#2f6bff]">bright</span>, <span className="text-[#ff6fa8]">safe</span> and made for curious kids.
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }} className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Nexus Elementary helps children build confidence through playful classrooms, caring teachers, project-based learning and a school culture parents can trust.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }} className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/admissions" className="kid-button kid-button-primary">Start admissions <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/about" className="kid-button kid-button-secondary">Explore the school</Link>
            </motion.div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map(([value, caption]) => (
                <div key={value} className="school-stat px-5 py-4">
                  <p className="font-heading text-2xl font-black text-slate-900">{value}</p>
                  <p className="mt-1 text-sm text-slate-500">{caption}</p>
                </div>
              ))}
            </div>
          </div>
          <FloatingScene />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {highlights.map((item, index) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .08 }} className="play-card-3d p-7">
              <div className={`inline-flex rounded-[20px] p-4 ${item.accent}`}><item.icon className="h-7 w-7" /></div>
              <h3 className="mt-5 font-heading text-2xl font-black text-slate-900">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            <p className="kid-badge bg-pink-100 text-pink-600">What children experience</p>
            <h2 className="mt-4 font-heading text-4xl font-black text-slate-900">Learning pathways that feel exciting and age-appropriate.</h2>
          </div>
          <Link href="/academics" className="hidden text-sm font-bold text-slate-700 md:inline-flex">See academics</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {pathways.map((path) => (
            <div key={path.label} className="play-card-3d overflow-hidden">
              <div className={`h-28 bg-gradient-to-br ${path.color} p-5 text-white`}>
                <path.icon className="h-7 w-7" />
              </div>
              <div className="p-6">
                <h3 className="font-heading text-xl font-black text-slate-900">{path.label}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{path.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr]">
          <div className="surface-dark overflow-hidden rounded-[36px] p-8 sm:p-10">
            <p className="kid-badge bg-white/15 text-blue-100">Parents love clarity</p>
            <h2 className="mt-4 font-heading text-4xl font-black">A school website that helps families actually understand the school.</h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-blue-100/90">Use the Family Guide, browse learning areas, explore the campus and review admissions in a clear step-by-step way. The site is built to answer parent questions quickly.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[28px] bg-white/10 p-5">
                <p className="text-xs font-black uppercase tracking-[0.24em] text-blue-100">Interactive guide</p>
                <p className="mt-2 text-lg font-black">Ask about tuition, grade levels, tours and school life.</p>
              </div>
              <div className="rounded-[28px] bg-white/10 p-5">
                <p className="text-xs font-black uppercase tracking-[0.24em] text-blue-100">Family resources</p>
                <p className="mt-2 text-lg font-black">Quick access to lunch, uniforms, transport and handbook details.</p>
              </div>
            </div>
          </div>
          <div className="play-card p-6 sm:p-7">
            <p className="kid-badge bg-amber-100 text-amber-700">Everyday school life</p>
            <h3 className="mt-4 font-heading text-2xl font-black">What families often ask first</h3>
            <div className="mt-6 space-y-4">
              {[
                ['What ages do you accept?', 'Kindergarten through Grade 6.'],
                ['How do tours work?', 'Book a school visit from the Contact page.'],
                ['Do you provide transport?', 'Yes, with route information in Resources.'],
                ['How can I follow student progress?', 'The parent portal demo shows the experience.'],
              ].map(([q, a]) => (
                <div key={q} className="rounded-[24px] bg-slate-50 p-5">
                  <p className="font-bold text-slate-900">{q}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="play-card-3d overflow-hidden p-8 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_.9fr] lg:items-center">
            <div>
              <p className="kid-badge bg-emerald-100 text-emerald-700">Ready to visit?</p>
              <h2 className="mt-4 font-heading text-4xl font-black text-slate-900">Come meet the teachers, see the rooms and feel the school atmosphere.</h2>
              <p className="mt-4 max-w-xl text-base leading-8 text-slate-600">Parents want to know where their children will grow. Schedule a campus visit and see our learning spaces in person.</p>
              <div className="mt-7 flex flex-col gap-4 sm:flex-row">
                <Link href="/contact" className="kid-button kid-button-primary">Book a tour</Link>
                <Link href="/calendar" className="kid-button kid-button-secondary"><Bus className="h-4 w-4" />View school events</Link>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {['Classrooms', 'Library', 'Play areas', 'Parent lounge'].map((label, i) => (
                <div key={label} className={`rounded-[28px] p-6 text-white ${['bg-[#2f6bff]','bg-[#ff6fa8]','bg-[#38c88f]','bg-[#ffbf3f] text-[#5f4300]'][i]}`}>
                  <p className="text-sm font-black uppercase tracking-[0.2em]">{label}</p>
                  <p className="mt-6 font-heading text-3xl font-black">0{i + 1}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
