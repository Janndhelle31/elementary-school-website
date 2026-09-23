"use client";

import React, { useState, useEffect, useCallback, memo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  FaUserCircle, FaBars, FaTimes, FaPhoneAlt, FaEnvelope,
  FaGraduationCap, FaBookOpen, FaUsers, FaSchool, FaCalendarAlt,
  FaHome, FaInfoCircle, FaQuestionCircle, FaNewspaper
} from 'react-icons/fa';
import { HiSparkles, HiChevronDown } from 'react-icons/hi';
import { motion, AnimatePresence } from 'framer-motion';

// --- Types & Constants ---
const MAIN_NAV = [
  { name: 'Home', href: '/', icon: <FaHome /> },
  {
    name: 'Academics',
    href: '/academics',
    icon: <FaGraduationCap />,
    submenu: [
      { name: 'Curriculum Overview', href: '/academics' },
      { name: 'Subject Roadmaps', href: '/curriculum' },
      { name: 'Grade Levels', href: '/academics#grades' },
      { name: 'Special Programs', href: '/academics#programs' },
    ]
  },
  { name: 'Faculty', href: '/faculty', icon: <FaUsers /> },
  { name: 'Admissions', href: '/admissions', icon: <FaSchool /> },
  {
    name: 'Resources',
    href: '/resources',
    icon: <FaBookOpen />,
    submenu: [
      { name: 'Student Handbook', href: '/resources/handbook' },
      { name: 'Lunch Program', href: '/resources/lunch' },
      { name: 'Uniform Policy', href: '/resources/uniform' },
      { name: 'Transportation', href: '/resources/transportation' },
    ]
  },
  { name: 'Calendar', href: '/calendar', icon: <FaCalendarAlt /> },
  { name: 'News', href: '/news', icon: <FaNewspaper /> },
];

const UTILITY_LINKS = [
  { name: 'FAQ', href: '/faq', icon: <FaQuestionCircle /> },
  { name: 'About', href: '/about', icon: <FaInfoCircle /> },
  { name: 'Contact', href: '/contact', icon: <FaPhoneAlt /> },
];

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  // 1. Optimized Scroll Listener
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20 && !isScrolled) setIsScrolled(true);
      if (window.scrollY <= 20 && isScrolled) setIsScrolled(false);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isScrolled]);

  // 2. Prevent scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'unset';
  }, [isMobileMenuOpen]);

  const closeMenus = useCallback(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, []);

  return (
    <>
      {/* Top Utility Bar */}
      <div className={`bg-slate-900 text-slate-300 transition-all duration-300 hidden lg:block ${isScrolled ? 'h-0 opacity-0 overflow-hidden' : 'py-2 border-b border-white/10'}`}>
        <div className="max-w-7xl mx-auto px-8 flex justify-between items-center text-[11px] font-semibold tracking-wide uppercase">
          <div className="flex gap-6">
            <a href="tel:5551234567" className="flex items-center gap-2 hover:text-white transition-colors">
              <FaPhoneAlt className="text-blue-400" /> (555) 123-4567
            </a>
            <a href="mailto:info@nexuselementary.edu" className="flex items-center gap-2 hover:text-white transition-colors">
              <FaEnvelope className="text-blue-400" /> info@nexuselementary.edu
            </a>
          </div>
          <div className="flex gap-5">
            {UTILITY_LINKS.map((link) => (
              <Link key={link.name} href={link.href} className="hover:text-white transition-colors">
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-2' : 'bg-white py-4'}`}>
        <nav className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">

          {/* Logo */}
          <Logo />

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center bg-slate-50/50 p-1 rounded-2xl border border-slate-100">
            {MAIN_NAV.map((link) => (
              <NavItem
                key={link.name}
                link={link}
                isActive={pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))}
                isOpen={activeDropdown === link.name}
                onMouseEnter={() => setActiveDropdown(link.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              />
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="hidden sm:flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 transition-all active:scale-95"
            >
              <FaUserCircle className="text-lg" />
              <span>Portal</span>
            </Link>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
              className="lg:hidden w-11 h-11 flex items-center justify-center bg-slate-100 rounded-xl text-slate-600"
            >
              {isMobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu Component */}
        <MobileMenu isOpen={isMobileMenuOpen} onClose={closeMenus} pathname={pathname} />
      </header>
    </>
  );
}

// --- Sub-Components (Cleanliness) ---

const Logo = () => (
  <Link href="/" className="flex items-center gap-3 group shrink-0">
    <div className="relative">
      <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center text-white shadow-md">
        <span className="font-black text-xl tracking-tighter">N</span>
      </div>
      <div className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 rounded-full flex items-center justify-center">
        <HiSparkles className="text-white text-[8px]" />
      </div>
    </div>
    <div className="flex flex-col">
      <span className="text-xl font-black tracking-tight text-slate-900 leading-none">
        Nexus<span className="text-blue-600">Elementary</span>
      </span>
      <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400 mt-1">
        A Place to Grow
      </span>
    </div>
  </Link>
);

interface NavItemProps {
  link: {
    name: string;
    href: string;
    icon: React.ReactNode;
    submenu?: { name: string; href: string }[];
  };
  isActive: boolean;
  isOpen: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

const NavItem = ({ link, isActive, isOpen, onMouseEnter, onMouseLeave }: NavItemProps) => (
  <div className="relative" onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
    <Link
      href={link.href}
      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
        isActive ? 'text-blue-600' : 'text-slate-600 hover:text-blue-600'
      }`}
    >
      {link.name}
      {link.submenu && <HiChevronDown className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />}
    </Link>

    <AnimatePresence>
      {link.submenu && isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          className="absolute top-full left-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 overflow-hidden"
        >
          {link.submenu.map((sub) => (
            <Link
              key={sub.name}
              href={sub.href}
              className="block px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
            >
              {sub.name}
            </Link>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
}

const MobileMenu = ({ isOpen, onClose, pathname }: MobileMenuProps) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div
        initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed inset-0 z-[60] bg-white lg:hidden flex flex-col"
      >
        <div className="p-6 flex justify-between items-center border-b border-slate-100">
          <Logo />
          <button onClick={onClose} className="p-2 bg-slate-100 rounded-xl"><FaTimes /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          {MAIN_NAV.map((link) => (
            <div key={link.name} className="mb-4">
              <Link
                href={link.href}
                onClick={onClose}
                className={`flex items-center gap-3 text-xl font-bold p-3 rounded-xl ${pathname === link.href ? 'bg-blue-50 text-blue-600' : 'text-slate-700'}`}
              >
                <span className="text-blue-500 opacity-70">{link.icon}</span>
                {link.name}
              </Link>
              {link.submenu && (
                <div className="ml-11 mt-1 border-l-2 border-slate-100 pl-4 space-y-3">
                  {link.submenu.map(sub => (
                    <Link key={sub.name} href={sub.href} onClick={onClose} className="block text-slate-500 font-medium py-1">
                      {sub.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);