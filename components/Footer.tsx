"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  FaFacebook, FaTwitter, FaInstagram, FaLinkedin, 
  FaYoutube, FaEnvelope, FaPhone, FaMapMarkerAlt,
  FaGraduationCap, FaShieldAlt, FaHeart
} from 'react-icons/fa';
import { MdEmail, MdPhone } from 'react-icons/md';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'Academics', href: '/academics' },
    { name: 'Admissions', href: '/admissions' },
    { name: 'Calendar', href: '/calendar' },
    { name: 'News & Events', href: '/news' },
    { name: 'Contact', href: '/contact' },
  ];

  const resources = [
    { name: 'Parent Portal', href: '/dashboard' },
    { name: 'Student Handbook', href: '/resources/handbook' },
    { name: 'Lunch Menu', href: '/resources/lunch' },
    { name: 'Uniform Policy', href: '/resources/uniform' },
    { name: 'Transportation', href: '/resources/transportation' },
    { name: 'FAQs', href: '/faq' },
  ];

  const socialLinks = [
    { icon: <FaFacebook />, href: 'https://facebook.com', label: 'Facebook' },
    { icon: <FaTwitter />, href: 'https://twitter.com', label: 'Twitter' },
    { icon: <FaInstagram />, href: 'https://instagram.com', label: 'Instagram' },
    { icon: <FaLinkedin />, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: <FaYoutube />, href: 'https://youtube.com', label: 'YouTube' },
  ];

  return (
    <footer className="bg-[#1A1F2B] text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            
            {/* Brand Column */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-600 rounded-xl">
                  <FaGraduationCap className="text-2xl" />
                </div>
                <div>
                  <h2 className="text-2xl font-black tracking-tight">Nexus Elementary</h2>
                  <p className="text-blue-300 text-sm font-bold">A Place to Grow</p>
                </div>
              </div>
              
              <p className="text-slate-300 text-sm leading-relaxed">
                Nurturing curiosity, inspiring innovation, and building character 
                for the next generation of leaders and thinkers.
              </p>
              
              <div className="flex items-center gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3 }}
                    className="p-3 bg-slate-800 rounded-lg hover:bg-blue-600 transition-all hover:shadow-lg"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-black mb-6 flex items-center gap-2">
                Quick Links
                <span className="h-px flex-1 bg-blue-600/30"></span>
              </h3>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <Link 
                      href={link.href}
                      className="text-slate-300 hover:text-white flex items-center gap-2 group transition-colors"
                    >
                      <span className="w-1.5 h-1.5 bg-blue-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="text-lg font-black mb-6 flex items-center gap-2">
                Resources
                <span className="h-px flex-1 bg-emerald-600/30"></span>
              </h3>
              <ul className="space-y-3">
                {resources.map((resource, index) => (
                  <li key={index}>
                    <Link 
                      href={resource.href}
                      className="text-slate-300 hover:text-white flex items-center gap-2 group transition-colors"
                    >
                      <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                      {resource.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-black mb-6 flex items-center gap-2">
                Contact Us
                <span className="h-px flex-1 bg-rose-600/30"></span>
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-slate-800 rounded-lg">
                    <FaMapMarkerAlt className="text-rose-500" />
                  </div>
                  <div>
                    <p className="font-bold">Our Campus</p>
                    <p className="text-slate-300 text-sm">123 Education Lane<br />Learning City, LC 12345</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-slate-800 rounded-lg">
                    <MdPhone className="text-blue-500 text-lg" />
                  </div>
                  <div>
                    <p className="font-bold">Phone</p>
                    <p className="text-slate-300 text-sm">(555) 123-4567</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-slate-800 rounded-lg">
                    <MdEmail className="text-emerald-500 text-lg" />
                  </div>
                  <div>
                    <p className="font-bold">Email</p>
                    <p className="text-slate-300 text-sm">info@nexuselementary.edu</p>
                  </div>
                </div>
              </div>

              {/* Newsletter Signup */}
              <div className="mt-8">
                <p className="text-sm font-bold mb-3">Stay Updated</p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="flex-1 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-bold transition-colors">
                    Join
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="my-12 border-t border-slate-800"></div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-6 text-sm text-slate-400">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="/accessibility" className="hover:text-white transition-colors">
                Accessibility
              </Link>
              <div className="flex items-center gap-2">
                <FaShieldAlt className="text-green-500" />
                <span>SSL Secured</span>
              </div>
            </div>
            
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <FaHeart className="text-rose-500" />
              <span>Made with care for our students</span>
            </div>
            
            <p className="text-slate-400 text-sm">
              © {currentYear} Nexus Elementary School. All rights reserved.
            </p>
          </div>
        </div>

        {/* Back to Top Button */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="absolute right-8 top-8 p-3 bg-slate-800 hover:bg-blue-600 rounded-xl transition-all group"
          aria-label="Back to top"
        >
          <div className="relative">
            <div className="w-2 h-2 border-t-2 border-l-2 border-white rotate-45 -translate-y-1"></div>
            <div className="absolute inset-0 border-t-2 border-l-2 border-white rotate-45 -translate-y-1 opacity-0 group-hover:opacity-100 group-hover:-translate-y-2 transition-all"></div>
          </div>
        </button>
      </div>
    </footer>
  );
}