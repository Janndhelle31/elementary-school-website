"use client";

import React from 'react';
import { FaMoneyBillWave, FaTriangleExclamation, FaDownload, FaArrowTrendUp } from 'react-icons/fa6';

export default function FinancialsPage() {
  const transactions = [
    { id: "#TX-9042", user: "Rodriguez Family", amount: "$450.00", status: "Success", type: "Tuition" },
    { id: "#TX-9041", user: "Chen Family", amount: "$450.00", status: "Processing", type: "Tuition" },
  ];

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto">
      <header className="mb-12">
        <h1 className="text-3xl font-black uppercase tracking-tighter">Financial Intelligence</h1>
        <p className="text-slate-500 font-mono text-[10px] mt-1 tracking-widest italic">ENCRYPTED_FINANCIAL_TUNNEL_ESTABLISHED</p>
      </header>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-[2.5rem] p-8">
          <h3 className="font-black mb-6 flex items-center gap-2 tracking-widest text-sm text-slate-400">
            <FaMoneyBillWave className="text-emerald-500" /> TRANSACTION_LOG
          </h3>
          <div className="space-y-4">
            {transactions.map((tx, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-slate-950/50 rounded-2xl border border-slate-800 hover:border-emerald-500/30 transition-all cursor-default">
                <div>
                  <p className="text-xs font-black">{tx.user}</p>
                  <p className="text-[10px] font-mono text-slate-600">{tx.id}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-slate-100">{tx.amount}</p>
                  <p className={`text-[9px] font-black uppercase ${tx.status === 'Success' ? 'text-emerald-500' : 'text-amber-500'}`}>{tx.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-rose-500/5 border border-rose-500/20 rounded-[2.5rem] p-8">
          <h3 className="font-black mb-6 flex items-center gap-2 text-rose-500 text-sm tracking-widest uppercase">
            <FaTriangleExclamation /> Delinquent_Accounts
          </h3>
          <p className="text-5xl font-black text-rose-500">14</p>
          <p className="text-[10px] text-slate-500 mt-4 font-medium uppercase tracking-widest">Total Risk Exposure: $6,300</p>
          <button className="w-full mt-8 py-4 bg-rose-500 text-slate-950 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-rose-400 transition-all shadow-lg shadow-rose-900/40">
            Notify All Overdue
          </button>
        </div>
      </div>
    </div>
  );
}