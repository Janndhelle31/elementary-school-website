"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  FaArrowLeft, FaUtensils, FaAppleAlt, 
  FaHeartbeat, FaCalendarWeek, FaDownload,
  FaRegClock, FaExclamationTriangle, FaLeaf
} from 'react-icons/fa';

export default function LunchPage() {
  const [activeDay, setActiveDay] = useState('Monday');

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  
  const weeklyMenu = {
    'Monday': {
      entrees: ['Grilled Chicken Tenders', 'Veggie Pasta', 'Cheese Pizza'],
      sides: ['Steamed Broccoli', 'Fresh Fruit Cup', 'Whole Grain Roll'],
      special: 'Local Apple Day'
    },
    'Tuesday': {
      entrees: ['Turkey & Cheese Sandwich', 'Black Bean Burgers', 'Chicken Noodle Soup'],
      sides: ['Carrot Sticks', 'Yogurt Parfait', 'Sweet Potato Fries'],
      special: 'Vegetarian Focus'
    },
    'Wednesday': {
      entrees: ['Beef Tacos', 'Bean & Cheese Burritos', 'Garden Salad'],
      sides: ['Corn', 'Sliced Peaches', 'Brown Rice'],
      special: 'Mexican Fiesta'
    },
    'Thursday': {
      entrees: ['Baked Fish Sticks', 'Mac & Cheese', 'Veggie Stir Fry'],
      sides: ['Green Beans', 'Apple Slices', 'Dinner Roll'],
      special: 'Seafood Special'
    },
    'Friday': {
      entrees: ['Cheese Pizza', 'Chicken Nuggets', 'Pasta Marinara'],
      sides: ['Salad Bar', 'Fruit Salad', 'Garlic Bread'],
      special: 'Pizza Party Day'
    },
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-32 px-6 bg-gradient-to-br from-emerald-600 to-emerald-800 text-white overflow-hidden">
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
                <FaUtensils /> Nutrition & Wellness
              </div>
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none mb-6">
                School Lunch <br/>Program
              </h1>
              <p className="text-xl text-emerald-100 max-w-3xl">
                Healthy, delicious meals prepared daily with locally-sourced ingredients 
                to fuel our students&apos; learning and growth.
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20">
              <div className="text-center">
                <div className="text-4xl font-black mb-2">$3.50</div>
                <div className="text-sm uppercase tracking-widest opacity-70">Per Meal</div>
                <div className="mt-4 text-xs text-emerald-200">Free & reduced options available</div>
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
              <h2 className="text-3xl font-black text-slate-900 mb-6">Weekly Menu</h2>
              <p className="text-slate-600 mb-8">
                Our menus are designed by certified nutritionists to provide balanced meals 
                that meet USDA guidelines and accommodate various dietary needs.
              </p>
            </div>

            {/* Day Selector */}
            <div className="flex overflow-x-auto gap-2 mb-8 pb-4">
              {days.map((day) => (
                <button
                  key={day}
                  onClick={() => setActiveDay(day)}
                  className={`px-6 py-3 rounded-xl font-bold whitespace-nowrap transition-all ${
                    activeDay === day 
                      ? 'bg-emerald-600 text-white' 
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>

            {/* Daily Menu */}
            <div className="bg-white rounded-2xl border-2 border-slate-100 p-8 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-black text-slate-900">{activeDay}&apos;s Menu</h3>
                <div className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-sm font-bold">
                  {weeklyMenu[activeDay as keyof typeof weeklyMenu].special}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-black text-slate-900 mb-4 text-lg flex items-center gap-2">
                    <FaUtensils /> Main Entrées
                  </h4>
                  <ul className="space-y-2">
                    {weeklyMenu[activeDay as keyof typeof weeklyMenu].entrees.map((item, index) => (
                      <li key={index} className="flex items-center gap-3 text-slate-700">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-black text-slate-900 mb-4 text-lg flex items-center gap-2">
                    <FaAppleAlt /> Sides & Extras
                  </h4>
                  <ul className="space-y-2">
                    {weeklyMenu[activeDay as keyof typeof weeklyMenu].sides.map((item, index) => (
                      <li key={index} className="flex items-center gap-3 text-slate-700">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Meal Times */}
            <div className="bg-slate-50 rounded-2xl border-2 border-slate-100 p-8">
              <h3 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
                <FaRegClock /> Meal Schedule
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold text-slate-700 mb-3">Lunch Periods</h4>
                  <ul className="space-y-2">
                    <li className="flex justify-between py-2 border-b border-slate-200">
                      <span>Kindergarten - 1st Grade</span>
                      <span className="font-bold">11:00 AM - 11:30 AM</span>
                    </li>
                    <li className="flex justify-between py-2 border-b border-slate-200">
                      <span>2nd - 3rd Grade</span>
                      <span className="font-bold">11:45 AM - 12:15 PM</span>
                    </li>
                    <li className="flex justify-between py-2">
                      <span>4th - 5th Grade</span>
                      <span className="font-bold">12:30 PM - 1:00 PM</span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-bold text-slate-700 mb-3">Breakfast Service</h4>
                  <p className="text-slate-600 mb-4">Available daily in the cafeteria</p>
                  <div className="bg-white p-4 rounded-xl border border-slate-200">
                    <div className="flex justify-between items-center">
                      <span>Monday - Friday</span>
                      <span className="font-bold">7:30 AM - 8:15 AM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            <div className="bg-white rounded-2xl border-2 border-slate-100 p-8">
              <h4 className="font-black text-slate-900 mb-6 text-lg">Nutrition Standards</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <FaLeaf className="text-emerald-600 mt-1" />
                  <div>
                    <h5 className="font-bold text-slate-900">Locally Sourced</h5>
                    <p className="text-sm text-slate-600">30% of ingredients from local farms</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FaHeartbeat className="text-rose-600 mt-1" />
                  <div>
                    <h5 className="font-bold text-slate-900">Health Focused</h5>
                    <p className="text-sm text-slate-600">Meals meet USDA nutrition standards</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FaExclamationTriangle className="text-amber-600 mt-1" />
                  <div>
                    <h5 className="font-bold text-slate-900">Allergy Aware</h5>
                    <p className="text-sm text-slate-600">Nut-free kitchen, gluten-free options</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-emerald-50 rounded-2xl border-2 border-emerald-100 p-8">
              <h4 className="font-black text-emerald-900 mb-4">Payment & Accounts</h4>
              <p className="text-emerald-800 text-sm mb-6">
                Manage your child&apos;s lunch account online through the Parent Portal.
              </p>
              <div className="space-y-3">
                <a href="#" className="block text-emerald-700 hover:text-emerald-900 font-bold">
                  → Add Funds to Account
                </a>
                <a href="#" className="block text-emerald-700 hover:text-emerald-900 font-bold">
                  → Apply for Free/Reduced Lunch
                </a>
                <a href="#" className="block text-emerald-700 hover:text-emerald-900 font-bold">
                  → View Account Balance
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl border-2 border-slate-100 p-8">
              <h4 className="font-black text-slate-900 mb-4">Download Menu</h4>
              <p className="text-slate-600 text-sm mb-6">
                Get the full monthly menu calendar.
              </p>
              <button className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-slate-100 hover:bg-emerald-50 text-slate-700 rounded-xl font-bold transition-all">
                <FaDownload /> Download PDF Calendar
              </button>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}