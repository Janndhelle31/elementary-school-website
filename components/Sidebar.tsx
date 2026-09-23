'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { 
  FiHome, 
  FiUsers, 
  FiBook, 
  FiBarChart2, 
  FiBell,
  FiSettings,
  FiCalendar
} from 'react-icons/fi';

interface SidebarProps {
  role: 'admin' | 'teacher' | 'student';
}

export default function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();

  const adminLinks = [
    { href: '/dashboard/admin', label: 'Dashboard', icon: FiHome },
    { href: '/dashboard/admin/students', label: 'Students', icon: FiUsers },
    { href: '/dashboard/admin/teachers', label: 'Teachers', icon: FiUsers },
    { href: '/dashboard/admin/announcements', label: 'Announcements', icon: FiBell },
    { href: '/dashboard/admin/classes', label: 'Classes', icon: FiBook },
    { href: '/dashboard/admin/reports', label: 'Reports', icon: FiBarChart2 },
  ];

  const teacherLinks = [
    { href: '/dashboard/teacher', label: 'Dashboard', icon: FiHome },
    { href: '/dashboard/teacher/classes', label: 'My Classes', icon: FiBook },
    { href: '/dashboard/teacher/grades', label: 'Grades', icon: FiBarChart2 },
    { href: '/dashboard/teacher/attendance', label: 'Attendance', icon: FiCalendar },
    { href: '/dashboard/teacher/announcements', label: 'Announcements', icon: FiBell },
  ];

  const studentLinks = [
    { href: '/dashboard/student', label: 'Dashboard', icon: FiHome },
    { href: '/dashboard/student/grades', label: 'My Grades', icon: FiBarChart2 },
    { href: '/dashboard/student/schedule', label: 'Schedule', icon: FiCalendar },
    { href: '/dashboard/student/announcements', label: 'Announcements', icon: FiBell },
  ];

  const links = role === 'admin' ? adminLinks : 
                role === 'teacher' ? teacherLinks : 
                studentLinks;

  return (
    <div className="w-64 bg-white dark:bg-gray-800 shadow-lg h-full">
      <div className="p-6">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
          {role.charAt(0).toUpperCase() + role.slice(1)} Panel
        </h2>
      </div>
      <nav className="mt-4">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;
          
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center space-x-3 px-6 py-3 transition-colors ${
                isActive
                  ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-r-4 border-blue-600'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="absolute bottom-0 w-64 p-6 border-t dark:border-gray-700">
        <Link
          href="/dashboard/settings"
          className="flex items-center space-x-3 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300"
        >
          <FiSettings className="w-5 h-5" />
          <span>Settings</span>
        </Link>
      </div>
    </div>
  );
}