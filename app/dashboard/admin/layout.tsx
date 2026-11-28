"use client";

import React from 'react';
import { FaShieldAlt, FaUserTie, FaChartLine, FaDatabase, FaSignOutAlt } from 'react-icons/fa';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { icon: <FaShieldAlt />, path: '/dashboard/admin', label: 'Mainframe' },
    { icon: <FaUserTie />, path: '/dashboard/admin/users', label: 'Users' },
    { icon: <FaChartLine />, path: '/dashboard/admin/financials', label: 'Revenue' },
    { icon: <FaDatabase />, path: '/dashboard/admin/system', label: 'System' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 flex text-slate-100 selection:bg-emerald-500/30">
      {/* High-Tech Admin Sidebar */}
      <aside className="w-20 bg-slate-900 border-r border-slate-800 hidden md:flex flex-col items-center py-8 gap-8 sticky top-0 h-screen">
        <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-slate-950 text-xl shadow-[0_0_20px_rgba(5,150,105,0.4)]">
          <FaShieldAlt />
        </div>
        
        <nav className="flex flex-col gap-6">
          {navItems.map((item) => (
            <Link 
              key={item.path} 
              href={item.path}
              className={`p-3 rounded-xl transition-all border ${
                pathname === item.path 
                ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-500' 
                : 'border-transparent text-slate-500 hover:text-emerald-400 hover:bg-slate-800'
              }`}
            >
              {item.icon}
            </Link>
          ))}
        </nav>

        <Link href="/portal" className="mt-auto p-3 text-slate-600 hover:text-rose-500 transition-all">
          <FaSignOutAlt />
        </Link>
      </aside>

      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}