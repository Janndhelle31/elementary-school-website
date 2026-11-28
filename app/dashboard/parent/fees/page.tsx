"use client";

import React from 'react';
import { FaWallet, FaReceipt, FaDownload, FaCreditCard } from 'react-icons/fa';

export default function FeesPage() {
  const history = [
    { id: "INV-004", date: "Feb 01, 2026", amount: "$450.00", status: "Pending" },
    { id: "INV-003", date: "Jan 01, 2026", amount: "$450.00", status: "Paid" },
    { id: "INV-002", date: "Dec 01, 2025", amount: "$450.00", status: "Paid" },
  ];

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto">
      <header className="mb-12">
        <h1 className="text-3xl font-black text-slate-900">Billing & Tuition</h1>
        <p className="text-slate-500 font-medium">Manage your school payments and history</p>
      </header>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Outstanding Balance */}
        <div className="lg:col-span-1">
          <div className="bg-rose-500 p-8 rounded-[3rem] text-white shadow-xl shadow-rose-200 sticky top-10">
            <FaWallet className="text-3xl mb-6 opacity-50" />
            <p className="text-xs font-black uppercase tracking-widest opacity-80">Total Due</p>
            <p className="text-5xl font-black my-2">$450.00</p>
            <button className="w-full bg-white text-rose-500 py-4 rounded-2xl font-black text-xs uppercase tracking-widest mt-6 hover:bg-rose-50 transition-colors flex items-center justify-center gap-2">
              <FaCreditCard /> Pay Now
            </button>
          </div>
        </div>

        {/* Invoice History */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-[3rem] p-8 shadow-kinder border border-rose-100">
            <h3 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2">
              <FaReceipt className="text-rose-500" /> Payment History
            </h3>
            <div className="space-y-4">
              {history.map((item, i) => (
                <div key={i} className="flex items-center justify-between p-5 bg-slate-50 rounded-[2rem] border border-transparent hover:border-rose-100 transition-all">
                  <div className="flex items-center gap-4">
                    <div className={`w-2 h-2 rounded-full ${item.status === 'Paid' ? 'bg-emerald-500' : 'bg-rose-500 animate-pulse'}`} />
                    <div>
                      <p className="font-black text-slate-800 text-sm">{item.id}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase">{item.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <p className="font-black text-slate-900">{item.amount}</p>
                    <button className="p-3 bg-white text-slate-400 rounded-xl hover:text-rose-500 transition-colors shadow-sm">
                      <FaDownload />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}