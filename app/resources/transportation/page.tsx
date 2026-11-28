"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  FaArrowLeft, FaBus, FaMapMarkerAlt, FaClock,
  FaExclamationTriangle, FaPhoneAlt, FaUserCheck,
  FaShieldAlt, FaCalendar, FaWalking, FaCar
} from 'react-icons/fa';

export default function TransportationPage() {
  const [activeRoute, setActiveRoute] = useState('route1');

  const busRoutes = [
    { 
      id: 'route1', 
      name: 'North Route', 
      color: 'bg-blue-100 text-blue-800',
      pickup: '7:00 AM - 7:20 AM',
      dropoff: '3:15 PM - 3:35 PM',
      areas: ['Maplewood', 'Oak Hills', 'Cedar Grove']
    },
    { 
      id: 'route2', 
      name: 'South Route', 
      color: 'bg-emerald-100 text-emerald-800',
      pickup: '7:10 AM - 7:30 AM',
      dropoff: '3:20 PM - 3:40 PM',
      areas: ['Pine Valley', 'Riverbend', 'Meadowbrook']
    },
    { 
      id: 'route3', 
      name: 'East Route', 
      color: 'bg-amber-100 text-amber-800',
      pickup: '7:20 AM - 7:40 AM',
      dropoff: '3:25 PM - 3:45 PM',
      areas: ['Sunset Hills', 'Greenfield', 'Hillcrest']
    },
    { 
      id: 'route4', 
      name: 'West Route', 
      color: 'bg-violet-100 text-violet-800',
      pickup: '7:30 AM - 7:50 AM',
      dropoff: '3:30 PM - 3:50 PM',
      areas: ['Westgate', 'Parkview', 'Lakewood']
    },
  ];

  const safetyRules = [
    'Arrive at bus stop 5 minutes early',
    'Wait 10 feet back from curb',
    'Cross only in front of bus when signaled',
    'Remain seated while bus is moving',
    'Keep aisles clear of backpacks',
    'No eating or drinking on the bus',
    'Follow driver instructions immediately'
  ];

  const selectedRoute = busRoutes.find(route => route.id === activeRoute);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-32 px-6 bg-gradient-to-br from-amber-600 to-orange-700 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <Link
            href="/resources"
            className="inline-flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity font-black uppercase text-[10px] tracking-widest mb-8"
          >
            <FaArrowLeft /> Back to Resources
          </Link>
          
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
                <FaBus /> Safe Travels
              </div>
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none mb-6">
                Transportation <br/>& Bus Services
              </h1>
              <p className="text-xl text-amber-100 max-w-3xl">
                Safe, reliable transportation services ensuring our students 
                arrive ready to learn and return home safely each day.
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20">
              <div className="text-center">
                <div className="text-4xl font-black mb-2">12</div>
                <div className="text-sm uppercase tracking-widest opacity-70">Bus Fleet</div>
                <div className="mt-4 text-xs text-amber-200">GPS tracked & monitored</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="mb-12">
              <h2 className="text-3xl font-black text-slate-900 mb-6">Bus Routes & Schedules</h2>
              <p className="text-slate-600 mb-8">
                Our transportation system serves all neighborhoods within our district boundaries. 
                All buses are equipped with GPS tracking and safety monitoring systems.
              </p>
            </div>

            {/* Route Selector */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {busRoutes.map((route) => (
                <button
                  key={route.id}
                  onClick={() => setActiveRoute(route.id)}
                  className={`p-4 rounded-xl font-bold transition-all ${route.color} ${
                    activeRoute === route.id ? 'ring-4 ring-offset-2 ring-current/30' : ''
                  }`}
                >
                  {route.name}
                </button>
              ))}
            </div>

            {/* Selected Route Details */}
            {selectedRoute && (
              <div className="bg-white rounded-2xl border-2 border-slate-100 p-8 mb-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <h3 className="text-2xl font-black text-slate-900">{selectedRoute.name} Details</h3>
                  <div className="flex gap-4">
                    <div className="text-center">
                      <div className="text-sm text-slate-500">Morning</div>
                      <div className="font-black text-lg">{selectedRoute.pickup}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm text-slate-500">Afternoon</div>
                      <div className="font-black text-lg">{selectedRoute.dropoff}</div>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-bold text-slate-700 mb-3 flex items-center gap-2">
                    <FaMapMarkerAlt /> Served Areas
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedRoute.areas.map((area, index) => (
                      <span key={index} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-4 bg-blue-50 rounded-xl">
                    <h5 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                      <FaClock /> Morning Pickup
                    </h5>
                    <p className="text-blue-800 text-sm">
                      Students should be at their stop 5 minutes before the scheduled window.
                    </p>
                  </div>
                  
                  <div className="p-4 bg-emerald-50 rounded-xl">
                    <h5 className="font-bold text-emerald-900 mb-2 flex items-center gap-2">
                      <FaClock /> Afternoon Dropoff
                    </h5>
                    <p className="text-emerald-800 text-sm">
                      Kindergarten students require parent/guardian present at stop.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Safety Rules */}
            <div className="bg-white rounded-2xl border-2 border-slate-100 p-8">
              <h3 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
                <FaShieldAlt className="text-amber-600" /> Safety Rules & Procedures
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-slate-700 mb-4">Bus Stop Safety</h4>
                  <ul className="space-y-2">
                    {safetyRules.slice(0, 4).map((rule, index) => (
                      <li key={index} className="flex items-center gap-3 text-slate-700">
                        <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                        {rule}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-slate-700 mb-4">On the Bus</h4>
                  <ul className="space-y-2">
                    {safetyRules.slice(4).map((rule, index) => (
                      <li key={index} className="flex items-center gap-3 text-slate-700">
                        <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                        {rule}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 p-4 bg-amber-50 border-2 border-amber-200 rounded-xl">
                <div className="flex items-start gap-3">
                  <FaExclamationTriangle className="text-amber-600 mt-1" />
                  <div>
                    <h5 className="font-bold text-amber-900 mb-1">Important Note</h5>
                    <p className="text-amber-800 text-sm">
                      Violation of safety rules may result in temporary suspension of bus privileges.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            <div className="bg-white rounded-2xl border-2 border-slate-100 p-8">
              <h4 className="font-black text-slate-900 mb-6 text-lg">Contact & Support</h4>
              <div className="space-y-6">
                <div className="p-4 bg-slate-50 rounded-xl">
                  <h5 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                    <FaPhoneAlt /> Transportation Office
                  </h5>
                  <p className="text-slate-600 text-sm">(555) 987-6543</p>
                  <p className="text-slate-500 text-xs">Mon-Fri 6:30 AM - 5:00 PM</p>
                </div>
                
                <div className="p-4 bg-slate-50 rounded-xl">
                  <h5 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                    <FaCalendar /> Schedule Changes
                  </h5>
                  <p className="text-slate-600 text-sm">
                    Check Parent Portal for weather delays, early dismissals, and schedule updates.
                  </p>
                </div>
                
                <div className="p-4 bg-slate-50 rounded-xl">
                  <h5 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                    <FaUserCheck /> Late Bus Service
                  </h5>
                  <p className="text-slate-600 text-sm">
                    Available for after-school activities. Must be pre-registered.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border-2 border-slate-100 p-8">
              <h4 className="font-black text-slate-900 mb-4">Alternative Options</h4>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                  <FaWalking className="text-blue-600" />
                  <div>
                    <h5 className="font-bold text-slate-900">Walking</h5>
                    <p className="text-slate-600 text-xs">Within 1-mile radius</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-3 bg-emerald-50 rounded-lg">
                  <FaCar className="text-emerald-600" />
                  <div>
                    <h5 className="font-bold text-slate-900">Carpool</h5>
                    <p className="text-slate-600 text-xs">Designated drop-off zone</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 rounded-2xl border-2 border-amber-100 p-8">
              <h4 className="font-black text-amber-900 mb-4">Bad Weather Protocol</h4>
              <p className="text-amber-800 text-sm mb-4">
                During inclement weather, bus schedules may be delayed. Notifications will be sent via:
              </p>
              <div className="space-y-2 text-xs text-amber-700">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                  <span>Parent Portal alerts</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                  <span>School website updates</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                  <span>Local news stations</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}