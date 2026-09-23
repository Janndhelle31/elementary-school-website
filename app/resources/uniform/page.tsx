"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  FaArrowLeft, FaTshirt, FaShoppingBag, 
  FaExclamationTriangle, FaCheckCircle,
  FaCalendarAlt, FaQuestionCircle, FaStore,
  FaFemale, FaMale, FaChild
} from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function UniformPage() {
  const [activeSection, setActiveSection] = useState('general');

  const sections = [
    { id: 'general', title: 'General Policy' },
    { id: 'boys', title: 'Boys Uniform' },
    { id: 'girls', title: 'Girls Uniform' },
    { id: 'shoes', title: 'Footwear' },
    { id: 'exceptions', title: 'Exceptions & Spirit Days' },
  ];

  const approvedItems = {
    tops: [
      'Navy or white polo shirts (short or long sleeve)',
      'Navy or white dress shirts',
      'Navy cardigan or sweater (optional)',
      'School spirit shirts on designated days'
    ],
    bottoms: [
      'Navy or khaki dress pants',
      'Navy or khaki shorts (length at or below knee)',
      'Navy or khaki skorts/skirts (length at or below knee)',
      'Navy jumpers (girls only)'
    ],
    footwear: [
      'Closed-toe shoes (required for safety)',
      'Athletic shoes for PE days',
      'Solid black, brown, or navy shoes',
      'Socks must be worn at all times'
    ]
  };

  const prohibitedItems = [
    'Jeans or denim of any color',
    'Leggings or yoga pants (except under skirts)',
    'Graphic t-shirts (except spirit wear)',
    'Hoodies or sweatshirts (except school-approved)',
    'Flip-flops, sandals, or open-toe shoes',
    'Clothing with tears, holes, or excessive wear',
    'Hats or caps inside the building'
  ];

  const vendors = [
    { name: 'School Store', location: 'Main Office', hours: 'Mon-Fri 8AM-3PM' },
    { name: 'Uniform Express', website: 'uniformexpress.com', phone: '(555) 123-4567' },
    { name: 'Academic Apparel', website: 'academicapparel.com', discount: '10% with school code' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-32 px-6 bg-gradient-to-br from-blue-600 to-indigo-800 text-white overflow-hidden">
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
                <FaTshirt /> Dress Code
              </div>
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none mb-6">
                School Uniform <br/>Policy
              </h1>
              <p className="text-xl text-blue-100 max-w-3xl">
                Maintaining a professional learning environment through consistent, 
                appropriate attire that promotes school pride and minimizes distractions.
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20">
              <div className="text-center">
                <div className="text-4xl font-black mb-2">100%</div>
                <div className="text-sm uppercase tracking-widest opacity-70">Compliance Required</div>
                <div className="mt-4 text-xs text-blue-200">Policy in effect: Aug 25, 2025</div>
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
            {/* Section Tabs */}
            <div className="flex overflow-x-auto gap-2 mb-8 pb-4">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`px-6 py-3 rounded-xl font-bold whitespace-nowrap transition-all ${
                    activeSection === section.id 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {section.title}
                </button>
              ))}
            </div>

            {/* Approved Items */}
            <div className="bg-white rounded-2xl border-2 border-slate-100 p-8 mb-8">
              <h3 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
                <FaCheckCircle className="text-emerald-600" /> Approved Uniform Items
              </h3>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div>
                  <h4 className="font-black text-slate-900 mb-4 flex items-center gap-2">
                    <FaTshirt /> Tops
                  </h4>
                  <ul className="space-y-2">
                    {approvedItems.tops.map((item, index) => (
                      <li key={index} className="flex items-center gap-3 text-slate-700">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-black text-slate-900 mb-4 flex items-center gap-2">
                    <FaShoppingBag /> Bottoms
                  </h4>
                  <ul className="space-y-2">
                    {approvedItems.bottoms.map((item, index) => (
                      <li key={index} className="flex items-center gap-3 text-slate-700">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-black text-slate-900 mb-4 flex items-center gap-2">
                    <FaChild /> Footwear
                  </h4>
                  <ul className="space-y-2">
                    {approvedItems.footwear.map((item, index) => (
                      <li key={index} className="flex items-center gap-3 text-slate-700">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Prohibited Items */}
            <div className="bg-rose-50 rounded-2xl border-2 border-rose-100 p-8 mb-8">
              <div className="flex items-start gap-4">
                <FaExclamationTriangle className="text-rose-600 text-2xl mt-1" />
                <div>
                  <h4 className="text-xl font-black text-rose-900 mb-4">Prohibited Items</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    {prohibitedItems.map((item, index) => (
                      <div key={index} className="flex items-center gap-3 text-rose-800">
                        <div className="w-2 h-2 bg-rose-500 rounded-full"></div>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Seasonal Guidelines */}
            <div className="bg-blue-50 rounded-2xl border-2 border-blue-100 p-8">
              <h3 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
                <FaCalendarAlt className="text-blue-600" /> Seasonal Guidelines
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold text-slate-700 mb-3">Winter (Nov - Feb)</h4>
                  <ul className="space-y-2 text-slate-600">
                    <li>• Navy fleece jackets allowed</li>
                    <li>• Long sleeve polos or dress shirts</li>
                    <li>• Uniform sweaters/cardigans</li>
                    <li>• Outdoor coats must be plain colors</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-bold text-slate-700 mb-3">Summer (May - Aug)</h4>
                  <ul className="space-y-2 text-slate-600">
                    <li>• Short sleeve polos permitted</li>
                    <li>• Uniform shorts allowed</li>
                    <li>• Sun hats for outdoor activities</li>
                    <li>• No tank tops or sleeveless shirts</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            <div className="bg-white rounded-2xl border-2 border-slate-100 p-8">
              <h4 className="font-black text-slate-900 mb-6 text-lg">Where to Purchase</h4>
              <div className="space-y-6">
                {vendors.map((vendor, index) => (
                  <div key={index} className="p-4 bg-slate-50 rounded-xl">
                    <div className="flex items-center gap-3 mb-2">
                      <FaStore className="text-blue-600" />
                      <h5 className="font-bold text-slate-900">{vendor.name}</h5>
                    </div>
                    {vendor.location && (
                      <p className="text-sm text-slate-600">Location: {vendor.location}</p>
                    )}
                    {vendor.hours && (
                      <p className="text-sm text-slate-600">Hours: {vendor.hours}</p>
                    )}
                    {vendor.website && (
                      <a href="#" className="text-sm text-blue-600 hover:underline block mt-1">
                        {vendor.website}
                      </a>
                    )}
                    {vendor.discount && (
                      <div className="mt-2 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded inline-block">
                        {vendor.discount}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border-2 border-slate-100 p-8">
              <h4 className="font-black text-slate-900 mb-4">Uniform Assistance</h4>
              <p className="text-slate-600 text-sm mb-6">
                Financial assistance is available for families in need. All requests are confidential.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-blue-600 font-bold hover:underline"
              >
                <FaQuestionCircle /> Request Assistance
              </Link>
            </div>

            <div className="bg-amber-50 rounded-2xl border-2 border-amber-100 p-8">
              <h4 className="font-black text-amber-900 mb-4">Spirit Days</h4>
              <p className="text-amber-800 text-sm mb-4">
                Every Friday is Spirit Day! Students may wear school spirit wear instead of regular uniform.
              </p>
              <div className="text-xs text-amber-700">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                  <span>School t-shirts</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                  <span>Jeans (no tears/holes)</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}