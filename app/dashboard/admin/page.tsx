"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FaShieldAlt, FaChartBar, FaMicrochip, FaServer, FaUsers,
  FaDatabase, FaLock, FaBell, FaCog, FaSearch, FaExclamationTriangle,
  FaEye, FaDownload, FaSync, FaTerminal, FaNetworkWired, FaMemory,
  FaFileInvoice, FaCalendarCheck, FaUserCheck, FaChartLine,
  FaBell as FaBellIcon, FaArrowUp
} from 'react-icons/fa';
import { HiOutlineChip, HiOutlineKey } from 'react-icons/hi';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState(5);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [sessionTime, setSessionTime] = useState('');

  // Mock system metrics
  const [systemMetrics, setSystemMetrics] = useState({
    activeUsers: 1247,
    cpuLoad: 24,
    memoryUsage: 76,
    storageUsage: 68,
    networkLatency: 28,
    uptime: '99.9%',
    securityScore: 94,
    revenueToday: 28500
  });

  const refreshMetrics = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setSystemMetrics({
        activeUsers: Math.floor(1200 + Math.random() * 100),
        cpuLoad: Math.floor(20 + Math.random() * 10),
        memoryUsage: Math.floor(70 + Math.random() * 10),
        storageUsage: Math.floor(65 + Math.random() * 10),
        networkLatency: Math.floor(20 + Math.random() * 15),
        uptime: '99.9%',
        securityScore: Math.floor(90 + Math.random() * 10),
        revenueToday: Math.floor(28000 + Math.random() * 3000)
      });
      setIsRefreshing(false);
    }, 1000);
  };

  useEffect(() => {
    const interval = setInterval(refreshMetrics, 30000);
    return () => clearInterval(interval);
  }, []);

  // Set session time on the client only (avoids SSR hydration mismatch)
  useEffect(() => {
    const updateTime = () => setSessionTime(new Date().toLocaleTimeString());
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <FaChartBar /> },
    { id: 'users', label: 'Users', icon: <FaUsers /> },
    { id: 'security', label: 'Security', icon: <FaShieldAlt /> },
    { id: 'analytics', label: 'Analytics', icon: <FaChartLine /> },
    { id: 'system', label: 'System', icon: <FaServer /> },
    { id: 'logs', label: 'Logs', icon: <FaTerminal /> },
  ];

  const quickActions = [
    { icon: <FaUserCheck />, label: 'Approve Users', color: 'bg-blue-500/20 text-blue-400', count: 12 },
    { icon: <FaFileInvoice />, label: 'Generate Reports', color: 'bg-emerald-500/20 text-emerald-400' },
    { icon: <FaCalendarCheck />, label: 'Audit Logs', color: 'bg-amber-500/20 text-amber-400', count: 3 },
    { icon: <FaSync />, label: 'Backup System', color: 'bg-violet-500/20 text-violet-400' },
  ];

  const systemLogs = [
    { time: '08:45:23', type: 'security', message: 'Security audit completed successfully', severity: 'low' },
    { time: '08:32:11', type: 'user', message: 'New admin user registered: admin@nexus.edu', severity: 'medium' },
    { time: '08:15:47', type: 'system', message: 'Database optimization completed', severity: 'low' },
    { time: '07:58:12', type: 'security', message: 'Failed login attempt blocked (IP: 192.168.1.105)', severity: 'high' },
    { time: '07:42:35', type: 'user', message: 'Bulk user import completed: 45 new students', severity: 'medium' },
  ];

  const recentAlerts = [
    { id: 1, title: 'High Memory Usage', description: 'Memory usage above 85% threshold', time: '10 min ago', resolved: false },
    { id: 2, title: 'Database Backup Failed', description: 'Scheduled backup did not complete', time: '1 hour ago', resolved: true },
    { id: 3, title: 'Unauthorized Access Attempt', description: 'Multiple failed login attempts detected', time: '2 hours ago', resolved: false },
  ];

  const statsCards = [
    {
      label: 'Active Users',
      value: systemMetrics.activeUsers.toLocaleString(),
      icon: <FaUsers />,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10',
      border: 'border-blue-500/20',
      trend: '+12%',
      change: 'positive'
    },
    {
      label: 'CPU Load',
      value: `${systemMetrics.cpuLoad}%`,
      icon: <HiOutlineChip />,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
      trend: '-3%',
      change: 'positive'
    },
    {
      label: 'Memory Usage',
      value: `${systemMetrics.memoryUsage}%`,
      icon: <FaMemory />,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/20',
      trend: '+5%',
      change: 'warning'
    },
    {
      label: 'Storage',
      value: `${systemMetrics.storageUsage}%`,
      icon: <FaDatabase />,
      color: 'text-violet-400',
      bg: 'bg-violet-500/10',
      border: 'border-violet-500/20',
      trend: '+8%',
      change: 'warning'
    },
    {
      label: 'Latency',
      value: `${systemMetrics.networkLatency}ms`,
      icon: <FaNetworkWired />,
      color: 'text-rose-400',
      bg: 'bg-rose-500/10',
      border: 'border-rose-500/20',
      trend: '-12ms',
      change: 'positive'
    },
    {
      label: 'Uptime',
      value: systemMetrics.uptime,
      icon: <FaServer />,
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10',
      border: 'border-cyan-500/20',
      trend: '99.9%',
      change: 'neutral'
    },
    {
      label: 'Security Score',
      value: `${systemMetrics.securityScore}/100`,
      icon: <FaShieldAlt />,
      color: 'text-green-400',
      bg: 'bg-green-500/10',
      border: 'border-green-500/20',
      trend: '+2',
      change: 'positive'
    },
    {
      label: 'Revenue Today',
      value: `$${systemMetrics.revenueToday.toLocaleString()}`,
      icon: <FaArrowUp />,
      color: 'text-teal-400',
      bg: 'bg-teal-500/10',
      border: 'border-teal-500/20',
      trend: '+$2.4k',
      change: 'positive'
    },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-rose-400 bg-rose-500/10 border-rose-500/20';
      case 'medium': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      case 'low': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      default: return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-4 md:p-6">
      {/* Top Navigation */}
      <header className="mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
              <FaShieldAlt className="text-xl" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
                Nexus OS <span className="text-emerald-400 font-mono text-sm">v2.4.0</span>
              </h1>
              <p className="text-slate-400 text-sm font-medium">Administrative Control Panel</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative hidden md:block">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search users, logs, or settings..."
                className="pl-10 pr-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-sm w-64 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>

            {/* Notifications */}
            <button className="relative w-10 h-10 flex items-center justify-center bg-slate-800/50 border border-slate-700 rounded-lg hover:bg-slate-800 transition-colors">
              <FaBell className="text-slate-400" />
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-xs font-black rounded-full flex items-center justify-center">
                  {notifications}
                </span>
              )}
            </button>

            {/* Refresh */}
            <button
              onClick={refreshMetrics}
              disabled={isRefreshing}
              className="w-10 h-10 flex items-center justify-center bg-emerald-500/20 border border-emerald-500/30 rounded-lg hover:bg-emerald-500/30 transition-colors disabled:opacity-50"
            >
              <FaSync className={`text-emerald-400 ${isRefreshing ? 'animate-spin' : ''}`} />
            </button>

            {/* Settings */}
            <button className="w-10 h-10 flex items-center justify-center bg-slate-800/50 border border-slate-700 rounded-lg hover:bg-slate-800 transition-colors">
              <FaCog className="text-slate-400" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex overflow-x-auto gap-1 pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 rounded-lg font-bold text-sm whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'text-slate-400 hover:text-slate-300 hover:bg-slate-800/50'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <div className="space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-3">
          {statsCards.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`${stat.bg} ${stat.border} border rounded-xl p-4 hover:scale-[1.02] transition-all cursor-pointer group`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`p-2 rounded-lg ${stat.bg}`}>
                  <span className={stat.color}>{stat.icon}</span>
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                  stat.change === 'positive' ? 'bg-emerald-500/20 text-emerald-400' :
                  stat.change === 'warning' ? 'bg-amber-500/20 text-amber-400' :
                  'bg-slate-500/20 text-slate-400'
                }`}>
                  {stat.trend}
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium mb-1">{stat.label}</p>
              <p className={`text-xl font-black ${stat.color} font-mono`}>{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {quickActions.map((action, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`${action.color} border border-current/20 rounded-xl p-4 hover:scale-[1.02] transition-all cursor-pointer`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 rounded-lg bg-current/20">
                  {action.icon}
                </div>
                {action.count && (
                  <span className="text-xs font-black px-2 py-1 rounded-full bg-white/10">
                    {action.count}
                  </span>
                )}
              </div>
              <p className="text-sm font-bold">{action.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts and Logs */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Revenue Chart */}
          <div className="lg:col-span-2 bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-black flex items-center gap-2">
                  <FaChartBar className="text-emerald-400" /> Revenue Analytics
                </h3>
                <p className="text-sm text-slate-400">Daily revenue trends for the past 7 days</p>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm font-bold transition-colors">
                <FaDownload /> Export
              </button>
            </div>
            <div className="h-64 flex items-end gap-2 px-4">
              {[65, 48, 82, 57, 93, 72, 88].map((height, i) => {
                const amounts = [28.5, 21.0, 36.2, 25.1, 41.0, 31.7, 38.8];
                return (
                  <div key={i} className="flex-1 group relative">
                    <div
                      className="w-full bg-gradient-to-t from-emerald-500/30 to-emerald-500/10 rounded-t-lg transition-all hover:from-emerald-500/50 hover:to-emerald-500/30 cursor-pointer"
                      style={{ height: `${height}%` }}
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 border border-slate-700 px-3 py-2 rounded-lg text-sm font-black opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                        <span className="text-emerald-400">${amounts[i]}k</span>
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-slate-900 border-b border-r border-slate-700 rotate-45"></div>
                      </div>
                    </div>
                    <div className="text-center mt-2">
                      <p className="text-xs text-slate-400">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* System Logs */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-black flex items-center gap-2">
                <FaTerminal className="text-emerald-400" /> System Logs
              </h3>
              <button className="text-sm text-slate-400 hover:text-slate-300">
                <FaEye />
              </button>
            </div>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {systemLogs.map((log, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-lg border ${getSeverityColor(log.severity)}`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-mono text-slate-400">{log.time}</span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      log.severity === 'high' ? 'bg-rose-500/20 text-rose-400' :
                      log.severity === 'medium' ? 'bg-amber-500/20 text-amber-400' :
                      'bg-emerald-500/20 text-emerald-400'
                    }`}>
                      {log.severity.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm font-medium">{log.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Alerts and Activity */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Alerts */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-black flex items-center gap-2">
                <FaExclamationTriangle className="text-amber-400" /> Recent Alerts
              </h3>
              <span className="text-sm text-slate-400">{recentAlerts.filter(a => !a.resolved).length} active</span>
            </div>
            <div className="space-y-3">
              {recentAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-4 rounded-lg border ${alert.resolved ? 'border-emerald-500/20 bg-emerald-500/5' : 'border-rose-500/20 bg-rose-500/5'}`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-bold">{alert.title}</h4>
                        {!alert.resolved && (
                          <span className="w-2 h-2 bg-rose-500 rounded-full animate-pulse"></span>
                        )}
                      </div>
                      <p className="text-sm text-slate-400 mb-2">{alert.description}</p>
                      <span className="text-xs text-slate-500">{alert.time}</span>
                    </div>
                    <button className={`px-3 py-1 rounded text-xs font-bold ${
                      alert.resolved
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'bg-rose-500/20 text-rose-400 hover:bg-rose-500/30'
                    }`}>
                      {alert.resolved ? 'Resolved' : 'Acknowledge'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* User Activity */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-black flex items-center gap-2">
                <FaUserCheck className="text-blue-400" /> Recent User Activity
              </h3>
              <button className="text-sm text-slate-400 hover:text-slate-300">View All</button>
            </div>
            <div className="space-y-4">
              {[
                { user: 'Admin User', action: 'Modified security settings', time: '2 min ago', ip: '192.168.1.1' },
                { user: 'Teacher Rodriguez', action: 'Uploaded grade reports', time: '15 min ago', ip: '192.168.1.45' },
                { user: 'Parent Johnson', action: 'Accessed student records', time: '1 hour ago', ip: '192.168.1.102' },
                { user: 'System', action: 'Automated backup completed', time: '3 hours ago', ip: 'Localhost' },
              ].map((activity, i) => (
                <div key={i} className="flex items-center gap-3 p-3 hover:bg-slate-800/30 rounded-lg transition-colors">
                  <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center">
                    <HiOutlineKey className="text-slate-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold">{activity.user}</h4>
                      <span className="text-xs text-slate-500">{activity.time}</span>
                    </div>
                    <p className="text-sm text-slate-400">{activity.action}</p>
                    <p className="text-xs text-slate-500 font-mono mt-1">IP: {activity.ip}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Status Bar */}
      <footer className="mt-8 pt-6 border-t border-slate-800">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span>System Status: <span className="text-emerald-400 font-bold">Operational</span></span>
            </div>
            <span className="hidden md:inline">•</span>
            <span>Last Backup: <span className="font-mono">Today, 02:00 AM</span></span>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-mono">Session: {sessionTime || '--:--:--'}</span>
            <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg font-bold text-sm transition-colors">
              <FaBellIcon className="inline mr-2" /> Mute Alerts
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}