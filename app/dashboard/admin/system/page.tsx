"use client";

import React, { useState } from 'react';
import { FaToggleOn, FaToggleOff, FaDatabase, FaWifi, FaLock } from 'react-icons/fa6';

export default function SystemPage() {
  const [settings, setSettings] = useState({
    enrollmentOpen: true,
    aiGrading: true,
    maintenanceMode: false,
  });

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto">
      <header className="mb-12">
        <h1 className="text-3xl font-black uppercase tracking-tighter">System Core</h1>
        <p className="text-slate-500 font-mono text-[10px] mt-1 tracking-widest">CLUSTER_ID: NEXUS-ALPHA-01</p>
      </header>

      <section className="bg-slate-900 border border-slate-800 rounded-[3rem] p-10">
        <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.3em] mb-10 flex items-center gap-2">
          <FaLock className="text-emerald-500" /> SECURITY_OVERRIDE
        </h3>
        
        <div className="space-y-10">
          {[
            { id: 'enrollmentOpen', label: 'External Registration', desc: 'Allow public access to application forms.' },
            { id: 'aiGrading', label: 'AI Intelligence Layer', desc: 'Enable automated feedback for written assignments.' },
            { id: 'maintenanceMode', label: 'Protocol Zero (Maintenance)', desc: 'Redirect all traffic to maintenance splash.' },
          ].map((item) => (
            <div key={item.id} className="flex items-center justify-between">
              <div className="max-w-md">
                <p className="font-black text-slate-100">{item.label}</p>
                <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-wider">{item.desc}</p>
              </div>
              <button 
                onClick={() => setSettings({...settings, [item.id]: !settings[item.id as keyof typeof settings]})}
                className={`text-4xl transition-all ${settings[item.id as keyof typeof settings] ? 'text-emerald-500' : 'text-slate-800'}`}
              >
                {settings[item.id as keyof typeof settings] ? <FaToggleOn /> : <FaToggleOff />}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}