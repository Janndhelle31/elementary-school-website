"use client";

import React, { useState } from 'react';
import { 
  FaClock, FaUsers, FaStar, FaSignOutAlt, FaGraduationCap,
  FaBell, FaSearch, FaCalendarAlt, FaChartLine, FaFileAlt,
  FaCog, FaQuestionCircle, FaHome, FaEnvelope, FaBook
} from 'react-icons/fa';
import { HiSparkles } from 'react-icons/hi';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

export default function TeacherLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

  const teacherName = "Ms. Rodriguez";
  const teacherSubject = "5th Grade Math";
  const unreadNotifications = 3;

  const mainNavItems = [
    { 
      icon: <FaHome />, 
      path: '/dashboard/teacher', 
      label: 'Dashboard',
      badge: null
    },
    { 
      icon: <FaClock />, 
      path: '/dashboard/teacher/schedule', 
      label: 'Schedule',
      submenu: [
        { label: 'Daily Planner', path: '/dashboard/teacher/schedule/daily' },
        { label: 'Weekly View', path: '/dashboard/teacher/schedule/weekly' },
        { label: 'Calendar', path: '/dashboard/teacher/schedule/calendar' },
      ]
    },
    { 
      icon: <FaUsers />, 
      path: '/dashboard/teacher/students', 
      label: 'Students',
      badge: '24',
      submenu: [
        { label: 'Class Roster', path: '/dashboard/teacher/students/roster' },
        { label: 'Attendance', path: '/dashboard/teacher/students/attendance' },
        { label: 'Behavior Log', path: '/dashboard/teacher/students/behavior' },
        { label: 'Parent Contacts', path: '/dashboard/teacher/students/contacts' },
      ]
    },
    { 
      icon: <FaStar />, 
      path: '/dashboard/teacher/grades', 
      label: 'Grades',
      submenu: [
        { label: 'Gradebook', path: '/dashboard/teacher/grades/gradebook' },
        { label: 'Assignments', path: '/dashboard/teacher/grades/assignments' },
        { label: 'Progress Reports', path: '/dashboard/teacher/grades/reports' },
        { label: 'Rubrics', path: '/dashboard/teacher/grades/rubrics' },
      ]
    },
    { 
      icon: <FaFileAlt />, 
      path: '/dashboard/teacher/lessons', 
      label: 'Lessons',
      badge: '5'
    },
    { 
      icon: <FaChartLine />, 
      path: '/dashboard/teacher/analytics', 
      label: 'Analytics'
    },
    { 
      icon: <FaBook />, 
      path: '/dashboard/teacher/resources', 
      label: 'Resources'
    },
  ];

  const utilityNavItems = [
    { icon: <FaCog />, path: '/dashboard/teacher/settings', label: 'Settings' },
    { icon: <FaQuestionCircle />, path: '/dashboard/teacher/help', label: 'Help' },
    { icon: <FaEnvelope />, path: '/dashboard/teacher/messages', label: 'Messages', badge: '2' },
  ];

  const notifications = [
    { id: 1, title: 'Parent Meeting Request', time: '10 min ago', read: false, type: 'meeting' },
    { id: 2, title: 'Assignment Submitted', time: '1 hour ago', read: false, type: 'assignment' },
    { id: 3, title: 'School Announcement', time: '3 hours ago', read: true, type: 'announcement' },
    { id: 4, title: 'Grade Review Request', time: 'Yesterday', read: true, type: 'grade' },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Implement search functionality
      console.log('Searching for:', searchQuery);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    // Implement logout logic
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50/30">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-sm border-b border-slate-100">
        <div className="px-6 py-3">
          <div className="flex items-center justify-between">
            
            {/* Left: Brand & Mobile Menu */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden w-10 h-10 flex items-center justify-center bg-slate-100 hover:bg-blue-100 rounded-xl text-slate-600 hover:text-blue-600 transition-colors"
              >
                {mobileMenuOpen ? <FaSignOutAlt className="rotate-90" /> : <FaGraduationCap />}
              </button>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center text-white shadow-lg">
                  <FaGraduationCap />
                </div>
                <div>
                  <h1 className="text-lg font-black text-slate-900 leading-tight">Teacher Dashboard</h1>
                  <p className="text-xs text-slate-500 font-medium">{teacherSubject}</p>
                </div>
              </div>
            </div>

            {/* Center: Search */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-8">
              <form onSubmit={handleSearch} className="w-full relative">
                <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search students, lessons, or resources..."
                  className="w-full pl-12 pr-4 py-3 bg-slate-100 border-2 border-transparent hover:border-blue-200 rounded-xl text-slate-700 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                />
              </form>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-3">
              {/* Mobile Search */}
              <button className="md:hidden w-10 h-10 flex items-center justify-center bg-slate-100 hover:bg-blue-100 rounded-xl text-slate-600 hover:text-blue-600 transition-colors">
                <FaSearch />
              </button>

              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setNotificationsOpen(!notificationsOpen)}
                  className="w-10 h-10 flex items-center justify-center bg-slate-100 hover:bg-blue-100 rounded-xl text-slate-600 hover:text-blue-600 transition-colors relative"
                >
                  <FaBell />
                  {unreadNotifications > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-xs font-black rounded-full flex items-center justify-center">
                      {unreadNotifications}
                    </span>
                  )}
                </button>

                <AnimatePresence>
                  {notificationsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-slate-100 z-40"
                    >
                      <div className="p-4 border-b border-slate-100">
                        <h3 className="font-black text-slate-900">Notifications</h3>
                        <p className="text-sm text-slate-500">{unreadNotifications} unread</p>
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {notifications.map((notification) => (
                          <div
                            key={notification.id}
                            className={`p-4 border-b border-slate-50 hover:bg-slate-50 cursor-pointer ${!notification.read ? 'bg-blue-50/50' : ''}`}
                          >
                            <div className="flex items-start gap-3">
                              <div className={`p-2 rounded-lg ${
                                notification.type === 'meeting' ? 'bg-blue-100 text-blue-600' :
                                notification.type === 'assignment' ? 'bg-emerald-100 text-emerald-600' :
                                notification.type === 'announcement' ? 'bg-amber-100 text-amber-600' :
                                'bg-rose-100 text-rose-600'
                              }`}>
                                {notification.type === 'meeting' ? <FaUsers /> :
                                 notification.type === 'assignment' ? <FaFileAlt /> :
                                 notification.type === 'announcement' ? <FaBell /> :
                                 <FaStar />}
                              </div>
                              <div className="flex-1">
                                <h4 className="font-bold text-slate-900">{notification.title}</h4>
                                <p className="text-sm text-slate-500">{notification.time}</p>
                              </div>
                              {!notification.read && (
                                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                      <Link
                        href="/dashboard/teacher/notifications"
                        className="block p-4 text-center text-blue-600 font-bold hover:bg-slate-50 rounded-b-xl"
                        onClick={() => setNotificationsOpen(false)}
                      >
                        View All Notifications
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* User Profile */}
              <div className="hidden md:flex items-center gap-3">
                <div className="text-right">
                  <p className="font-bold text-slate-900">{teacherName}</p>
                  <p className="text-xs text-slate-500">5th Grade Teacher</p>
                </div>
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg">
                  MR
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden md:flex w-72 bg-white border-r border-slate-100 flex-col sticky top-0 h-[calc(100vh-76px)]">
          {/* Teacher Profile */}
          <div className="p-6 border-b border-slate-100">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center text-white text-xl font-bold shadow-lg">
                  MR
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center border-2 border-white">
                  <HiSparkles className="text-white text-xs" />
                </div>
              </div>
              <div>
                <h2 className="text-lg font-black text-slate-900">{teacherName}</h2>
                <p className="text-sm text-slate-600">{teacherSubject}</p>
                <div className="flex items-center gap-1 mt-1">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span className="text-xs text-slate-500 font-medium">Active Now</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Navigation */}
          <nav className="flex-1 p-4 overflow-y-auto">
            <div className="space-y-1">
              {mainNavItems.map((item) => {
                const isActive = pathname === item.path || pathname.startsWith(item.path + '/');
                const hasSubmenu = item.submenu;
                const isSubmenuOpen = activeSubmenu === item.label;

                return (
                  <div key={item.path} className="relative">
                    <div className="flex items-center">
                      <Link
                        href={item.path}
                        className={`flex items-center gap-3 flex-1 p-3 rounded-xl transition-all group ${
                          isActive 
                            ? 'bg-gradient-to-r from-blue-50 to-blue-100/50 text-blue-600 border border-blue-200' 
                            : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                        }`}
                      >
                        <div className={`p-2 rounded-lg ${isActive ? 'bg-blue-100' : 'bg-slate-100 group-hover:bg-blue-100'}`}>
                          {item.icon}
                        </div>
                        <span className="font-bold flex-1">{item.label}</span>
                        {item.badge && (
                          <span className="px-2 py-0.5 bg-blue-100 text-blue-600 text-xs font-black rounded-full">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                      {hasSubmenu && (
                        <button
                          onClick={() => setActiveSubmenu(isSubmenuOpen ? null : item.label)}
                          className="p-3 text-slate-400 hover:text-blue-600"
                        >
                          <FaSignOutAlt className={`transform transition-transform ${isSubmenuOpen ? 'rotate-90' : '-rotate-90'}`} />
                        </button>
                      )}
                    </div>

                    {/* Submenu */}
                    {hasSubmenu && isSubmenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="ml-10 mt-1 space-y-1 overflow-hidden"
                      >
                        {item.submenu.map((subitem) => (
                          <Link
                            key={subitem.path}
                            href={subitem.path}
                            className="flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors group/subitem"
                          >
                            <div className="w-1.5 h-1.5 bg-blue-300 rounded-full group-hover/subitem:bg-blue-500"></div>
                            <span className="text-sm font-medium">{subitem.label}</span>
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>
          </nav>

          {/* Utility Navigation */}
          <div className="p-4 border-t border-slate-100">
            <div className="space-y-1">
              {utilityNavItems.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className="flex items-center gap-3 p-3 rounded-xl text-slate-600 hover:text-blue-600 hover:bg-slate-50 transition-all group"
                >
                  <div className="p-2 rounded-lg bg-slate-100 group-hover:bg-blue-100">
                    {item.icon}
                  </div>
                  <span className="font-bold">{item.label}</span>
                  {item.badge && (
                    <span className="ml-auto px-2 py-0.5 bg-rose-100 text-rose-600 text-xs font-black rounded-full">
                      {item.badge}
                    </span>
                  )}
                </Link>
              ))}
            </div>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="w-full mt-4 flex items-center gap-3 p-3 rounded-xl text-slate-600 hover:text-rose-600 hover:bg-rose-50 transition-all group"
            >
              <div className="p-2 rounded-lg bg-slate-100 group-hover:bg-rose-100">
                <FaSignOutAlt />
              </div>
              <span className="font-bold">Log Out</span>
            </button>
          </div>
        </aside>

        {/* Mobile Sidebar Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileMenuOpen(false)}
                className="fixed inset-0 bg-black/20 backdrop-blur-sm z-20 md:hidden"
              />
              <motion.aside
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 25 }}
                className="fixed inset-y-0 left-0 w-80 bg-white z-30 md:hidden overflow-y-auto"
              >
                {/* Mobile Sidebar Content */}
                <div className="p-6 border-b border-slate-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center text-white font-bold">
                        MR
                      </div>
                      <div>
                        <h2 className="font-black text-slate-900">{teacherName}</h2>
                        <p className="text-sm text-slate-600">{teacherSubject}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-10 h-10 flex items-center justify-center bg-slate-100 rounded-xl"
                    >
                      <FaSignOutAlt className="rotate-90" />
                    </button>
                  </div>
                </div>

                <nav className="p-4">
                  {mainNavItems.map((item) => (
                    <Link
                      key={item.path}
                      href={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 p-4 rounded-xl mb-2 ${
                        pathname === item.path || pathname.startsWith(item.path + '/')
                          ? 'bg-gradient-to-r from-blue-50 to-blue-100/50 text-blue-600 border border-blue-200'
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <div className={`p-2 rounded-lg ${
                        pathname === item.path || pathname.startsWith(item.path + '/')
                          ? 'bg-blue-100'
                          : 'bg-slate-100'
                      }`}>
                        {item.icon}
                      </div>
                      <span className="font-bold">{item.label}</span>
                      {item.badge && (
                        <span className="ml-auto px-2 py-0.5 bg-blue-100 text-blue-600 text-xs font-black rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  ))}
                </nav>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="flex-1 min-h-[calc(100vh-76px)] overflow-y-auto">
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>

      {/* Floating Action Button (Mobile) */}
      <button className="fixed bottom-6 right-6 md:hidden w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-2xl shadow-2xl shadow-blue-300 flex items-center justify-center z-10">
        <FaCalendarAlt className="text-xl" />
      </button>
    </div>
  );
}