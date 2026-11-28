"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, Sparkles, School, CalendarDays, BookOpen, Users, MapPinned } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const links = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Academics', href: '/academics' },
  { name: 'Campus', href: '/campus' },
  { name: 'Admissions', href: '/admissions' },
  { name: 'News', href: '/news' },
  { name: 'Contact', href: '/contact' },
];

const quick = [
  { label: 'Programs', icon: BookOpen, href: '/curriculum' },
  { label: 'Calendar', icon: CalendarDays, href: '/calendar' },
  { label: 'Faculty', icon: Users, href: '/faculty' },
  { label: 'Visit campus', icon: MapPinned, href: '/contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/50 bg-white/70 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-[18px] bg-gradient-to-br from-[#2f6bff] to-[#6aa1ff] text-white shadow-lg shadow-blue-200">
              <School className="h-6 w-6" />
              <div className="absolute -right-1 -top-1 rounded-full bg-[#ffbf3f] p-1 text-[#7a4b00] shadow-sm">
                <Sparkles className="h-3 w-3" />
              </div>
            </div>
            <div>
              <p className="font-heading text-lg font-black leading-none text-slate-900">Nexus Elementary</p>
              <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-slate-500">joyful learning campus</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className={`nav-link text-sm font-bold text-slate-700 transition hover:text-slate-950 ${pathname === link.href ? 'active text-slate-950' : ''}`}>
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link href="/dashboard" className="kid-button kid-button-secondary text-sm">Portal</Link>
            <Link href="/admissions" className="kid-button kid-button-primary text-sm">Apply now</Link>
          </div>

          <button onClick={() => setOpen(true)} className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm lg:hidden">
            <Menu className="h-5 w-5" />
          </button>
        </div>

        <div className="hidden gap-3 border-t border-slate-100 py-3 lg:flex">
          {quick.map((item) => (
            <Link key={item.label} href={item.href} className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-bold text-slate-600 shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-0.5 hover:text-slate-900">
              <item.icon className="h-4 w-4 text-[#2f6bff]" />
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, x: '100%' }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: '100%' }} className="fixed inset-0 z-[70] bg-[#0f2045]/60 backdrop-blur-sm lg:hidden">
            <div className="ml-auto flex h-full w-[88%] max-w-sm flex-col bg-white p-6 shadow-2xl">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="font-heading text-xl font-black text-slate-900">Nexus Elementary</p>
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400">Navigation</p>
                </div>
                <button onClick={() => setOpen(false)} className="rounded-2xl bg-slate-100 p-3"><X className="h-5 w-5" /></button>
              </div>

              <div className="space-y-3">
                {links.map((link) => (
                  <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="block rounded-3xl border border-slate-100 bg-slate-50 px-5 py-4 font-bold text-slate-700">
                    {link.name}
                  </Link>
                ))}
              </div>
              <div className="mt-auto space-y-3 pt-6">
                <Link href="/dashboard" onClick={() => setOpen(false)} className="block rounded-3xl border border-slate-200 px-5 py-4 text-center font-bold text-slate-700">Portal</Link>
                <Link href="/admissions" onClick={() => setOpen(false)} className="block rounded-3xl bg-[#2f6bff] px-5 py-4 text-center font-bold text-white shadow-lg shadow-blue-200">Apply now</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
