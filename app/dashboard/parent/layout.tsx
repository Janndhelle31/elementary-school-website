"use client";

import React, { useState } from 'react';
import { 
  FaHome, FaChild, FaWallet, FaCalendarAlt, FaSignOutAlt, FaHeart,
  FaBell, FaSearch, FaEnvelope, FaBook, FaUserFriends, FaChartLine,
  FaFileAlt, FaCog, FaQuestionCircle, FaCar, FaUtensils, FaGraduationCap,
  FaExclamationCircle
} from 'react-icons/fa';
import { HiSparkles } from 'react-icons/hi';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

export default function ParentLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

  const parentName = "Sarah Johnson";
  const childrenCount = 2;
  const unreadNotifications = 5;
  const upcomingEvents = 3;

  const mainNavItems = [
    { 
      icon: <FaHome />, 
      path: '/dashboard/parent', 
      label: 'Dashboard',
      badge: null
    },
    { 
      icon: <FaChild />, 
      path: '/dashboard/parent/children', 
      label: 'My Children',
      badge: childrenCount.toString(),
      submenu: [
        { label: 'Progress Reports', path: '/dashboard/parent/children/progress' },
        { label: 'Attendance', path: '/dashboard/parent/children/attendance' },
        { label: 'Health Records', path: '/dashboard/parent/children/health' },
        { label: 'Documents', path: '/dashboard/parent/children/documents' },
      ]
    },
    { 
      icon: <FaGraduationCap />, 
      path: '/dashboard/parent/academics', 
      label: 'Academics',
      submenu: [
        { label: 'Grades & Assignments', path: '/dashboard/parent/academics/grades' },
        { label: 'Homework', path: '/dashboard/parent/academics/homework' },
        { label: 'Teacher Messages', path: '/dashboard/parent/academics/messages' },
        { label: 'Curriculum', path: '/dashboard/parent/academics/curriculum' },
      ]
    },
    { 
      icon: <FaCalendarAlt />, 
      path: '/dashboard/parent/calendar', 
      label: 'Calendar',
      badge: upcomingEvents.toString(),
      submenu: [
        { label: 'School Events', path: '/dashboard/parent/calendar/events' },
        { label: 'Parent-Teacher', path: '/dashboard/parent/calendar/conferences' },
        { label: 'Sports Schedule', path: '/dashboard/parent/calendar/sports' },
        { label: 'School Holidays', path: '/dashboard/parent/calendar/holidays' },
      ]
    },
    { 
      icon: <FaWallet />, 
      path: '/dashboard/parent/finances', 
      label: 'Finances',
      badge: '1',
      submenu: [
        { label: 'Tuition Payments', path: '/dashboard/parent/finances/tuition' },
        { label: 'Lunch Accounts', path: '/dashboard/parent/finances/lunch' },
        { label: 'Activity Fees', path: '/dashboard/parent/finances/activities' },
        { label: 'Payment History', path: '/dashboard/parent/finances/history' },
      ]
    },
    { 
      icon: <FaBook />, 
      path: '/dashboard/parent/resources', 
      label: 'Resources'
    },
    { 
      icon: <FaUserFriends />, 
      path: '/dashboard/parent/community', 
      label: 'Community'
    },
  ];

  const utilityNavItems = [
    { icon: <FaEnvelope />, path: '/dashboard/parent/messages', label: 'Messages', badge: '3' },
    { icon: <FaChartLine />, path: '/dashboard/parent/analytics', label: 'Progress' },
    { icon: <FaCog />, path: '/dashboard/parent/settings', label: 'Settings' },
    { icon: <FaQuestionCircle />, path: '/dashboard/parent/help', label: 'Help' },
  ];

  const quickActions = [
    { icon: <FaUtensils />, label: 'Lunch Menu', color: 'bg-emerald-100 text-emerald-600', path: '/resources/lunch' },
    { icon: <FaCar />, label: 'Transportation', color: 'bg-amber-100 text-amber-600', path: '/resources/transportation' },
    { icon: <FaFileAlt />, label: 'Forms', color: 'bg-blue-100 text-blue-600', path: '/dashboard/parent/forms' },
  ];

  const notifications = [
    { id: 1, title: 'Field Trip Permission Due', time: 'Today', read: false, type: 'urgent' },
    { id: 2, title: 'Parent-Teacher Conference Scheduled', time: '2 hours ago', read: false, type: 'meeting' },
    { id: 3, title: 'Report Card Available', time: '1 day ago', read: false, type: 'academic' },
    { id: 4, title: 'Lunch Account Low Balance', time: '2 days ago', read: true, type: 'finance' },
    { id: 5, title: 'School Newsletter', time: '3 days ago', read: true, type: 'news' },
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
    <div className="min-h-screen bg-gradient-to-b from-rose-50/30 to-white">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-sm border-b border-rose-100">
        <div className="px-6 py-3">
          <div className="flex items-center justify-between">
            
            {/* Left: Brand & Mobile Menu */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden w-10 h-10 flex items-center justify-center bg-rose-100 hover:bg-rose-200 rounded-xl text-rose-600 hover:text-rose-700 transition-colors"
              >
                {mobileMenuOpen ? <FaSignOutAlt className="rotate-90" /> : <FaHeart />}
              </button>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-rose-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-rose-200/50">
                  <FaHeart />
                </div>
                <div>
                  <h1 className="text-lg font-black text-slate-900 leading-tight">Parent Dashboard</h1>
                  <p className="text-xs text-slate-500 font-medium">Connected to school life</p>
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
                  placeholder="Search messages, events, or resources..."
                  className="w-full pl-12 pr-4 py-3 bg-rose-50 border-2 border-transparent hover:border-rose-200 rounded-xl text-slate-700 placeholder-slate-400 focus:outline-none focus:border-rose-500 focus:bg-white transition-all"
                />
              </form>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-3">
              {/* Mobile Search */}
              <button className="md:hidden w-10 h-10 flex items-center justify-center bg-rose-100 hover:bg-rose-200 rounded-xl text-rose-600 hover:text-rose-700 transition-colors">
                <FaSearch />
              </button>

              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setNotificationsOpen(!notificationsOpen)}
                  className="w-10 h-10 flex items-center justify-center bg-rose-100 hover:bg-rose-200 rounded-xl text-rose-600 hover:text-rose-700 transition-colors relative"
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
                      className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-rose-100 z-40"
                    >
                      <div className="p-4 border-b border-rose-100">
                        <h3 className="font-black text-slate-900">Notifications</h3>
                        <p className="text-sm text-slate-500">{unreadNotifications} unread</p>
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {notifications.map((notification) => (
                          <div
                            key={notification.id}
                            className={`p-4 border-b border-rose-50 hover:bg-rose-50 cursor-pointer ${!notification.read ? 'bg-rose-50/50' : ''}`}
                          >
                            <div className="flex items-start gap-3">
                              <div className={`p-2 rounded-lg ${
                                notification.type === 'urgent' ? 'bg-rose-100 text-rose-600' :
                                notification.type === 'meeting' ? 'bg-blue-100 text-blue-600' :
                                notification.type === 'academic' ? 'bg-emerald-100 text-emerald-600' :
                                notification.type === 'finance' ? 'bg-amber-100 text-amber-600' :
                                'bg-slate-100 text-slate-600'
                              }`}>
                                {notification.type === 'urgent' ? <FaExclamationCircle /> :
                                 notification.type === 'meeting' ? <FaUserFriends /> :
                                 notification.type === 'academic' ? <FaGraduationCap /> :
                                 notification.type === 'finance' ? <FaWallet /> :
                                 <FaBell />}
                              </div>
                              <div className="flex-1">
                                <h4 className="font-bold text-slate-900">{notification.title}</h4>
                                <p className="text-sm text-slate-500">{notification.time}</p>
                              </div>
                              {!notification.read && (
                                <div className="w-2 h-2 bg-rose-500 rounded-full mt-2"></div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                      <Link
                        href="/dashboard/parent/notifications"
                        className="block p-4 text-center text-rose-600 font-bold hover:bg-rose-50 rounded-b-xl"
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
                  <p className="font-bold text-slate-900">{parentName}</p>
                  <p className="text-xs text-slate-500">Parent of {childrenCount} students</p>
                </div>
                <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-rose-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg">
                  SJ
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden md:flex w-72 bg-white border-r border-rose-100 flex-col sticky top-0 h-[calc(100vh-76px)]">
          {/* Parent Profile */}
          <div className="p-6 border-b border-rose-100">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-rose-500 to-rose-600 rounded-2xl flex items-center justify-center text-white text-xl font-bold shadow-lg">
                  SJ
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center border-2 border-white">
                  <HiSparkles className="text-white text-xs" />
                </div>
              </div>
              <div>
                <h2 className="text-lg font-black text-slate-900">{parentName}</h2>
                <p className="text-sm text-slate-600">Parent of {childrenCount} students</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="px-2 py-0.5 bg-rose-100 text-rose-600 text-xs font-bold rounded-full">
                    Active Parent
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="p-4 border-b border-rose-100">
            <p className="text-xs font-bold text-slate-400 mb-3 uppercase tracking-widest">Quick Actions</p>
            <div className="grid grid-cols-3 gap-2">
              {quickActions.map((action) => (
                <Link
                  key={action.label}
                  href={action.path}
                  className="flex flex-col items-center p-3 rounded-xl hover:shadow-md transition-all group"
                >
                  <div className={`p-2 rounded-lg ${action.color} mb-2 group-hover:scale-110 transition-transform`}>
                    {action.icon}
                  </div>
                  <span className="text-xs font-bold text-slate-700 text-center">{action.label}</span>
                </Link>
              ))}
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
                            ? 'bg-gradient-to-r from-rose-50 to-rose-100/50 text-rose-600 border border-rose-200' 
                            : 'text-slate-600 hover:text-rose-600 hover:bg-rose-50'
                        }`}
                      >
                        <div className={`p-2 rounded-lg ${isActive ? 'bg-rose-100' : 'bg-slate-100 group-hover:bg-rose-100'}`}>
                          {item.icon}
                        </div>
                        <span className="font-bold flex-1">{item.label}</span>
                        {item.badge && (
                          <span className="px-2 py-0.5 bg-rose-100 text-rose-600 text-xs font-black rounded-full">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                      {hasSubmenu && (
                        <button
                          onClick={() => setActiveSubmenu(isSubmenuOpen ? null : item.label)}
                          className="p-3 text-slate-400 hover:text-rose-600"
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
                            className="flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors group/subitem"
                          >
                            <div className="w-1.5 h-1.5 bg-rose-300 rounded-full group-hover/subitem:bg-rose-500"></div>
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
          <div className="p-4 border-t border-rose-100">
            <div className="space-y-1">
              {utilityNavItems.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className="flex items-center gap-3 p-3 rounded-xl text-slate-600 hover:text-rose-600 hover:bg-rose-50 transition-all group"
                >
                  <div className="p-2 rounded-lg bg-slate-100 group-hover:bg-rose-100">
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
                <div className="p-6 border-b border-rose-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-rose-600 rounded-2xl flex items-center justify-center text-white font-bold">
                        SJ
                      </div>
                      <div>
                        <h2 className="font-black text-slate-900">{parentName}</h2>
                        <p className="text-sm text-slate-600">Parent of {childrenCount} students</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-10 h-10 flex items-center justify-center bg-rose-100 rounded-xl text-rose-600"
                    >
                      <FaSignOutAlt className="rotate-90" />
                    </button>
                  </div>
                </div>

                {/* Quick Actions Mobile */}
                <div className="p-4 border-b border-rose-100">
                  <p className="text-xs font-bold text-slate-400 mb-3">Quick Actions</p>
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {quickActions.map((action) => (
                      <Link
                        key={action.label}
                        href={action.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex flex-col items-center p-3 min-w-[100px] rounded-xl bg-rose-50 hover:bg-rose-100 transition-colors"
                      >
                        <div className={`p-2 rounded-lg ${action.color} mb-2`}>
                          {action.icon}
                        </div>
                        <span className="text-xs font-bold text-slate-700 text-center">{action.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                <nav className="p-4">
                  {mainNavItems.map((item) => (
                    <div key={item.path} className="mb-2">
                      <Link
                        href={item.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center gap-3 p-4 rounded-xl ${
                          pathname === item.path || pathname.startsWith(item.path + '/')
                            ? 'bg-gradient-to-r from-rose-50 to-rose-100/50 text-rose-600 border border-rose-200'
                            : 'text-slate-600 hover:bg-rose-50'
                        }`}
                      >
                        <div className={`p-2 rounded-lg ${
                          pathname === item.path || pathname.startsWith(item.path + '/')
                            ? 'bg-rose-100'
                            : 'bg-slate-100'
                        }`}>
                          {item.icon}
                        </div>
                        <span className="font-bold">{item.label}</span>
                        {item.badge && (
                          <span className="ml-auto px-2 py-0.5 bg-rose-100 text-rose-600 text-xs font-black rounded-full">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    </div>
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
      <button className="fixed bottom-6 right-6 md:hidden w-14 h-14 bg-gradient-to-br from-rose-500 to-rose-600 text-white rounded-2xl shadow-2xl shadow-rose-300 flex items-center justify-center z-10">
        <FaEnvelope className="text-xl" />
      </button>
    </div>
  );
}