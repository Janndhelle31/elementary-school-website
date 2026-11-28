"use client";

import React from 'react';
import { FaUserEdit, FaTrash, FaUserPlus } from 'react-icons/fa';

export default function UserManagement() {
  const users = [
    { name: "Dr. Jenkins", role: "Teacher", status: "Active", mail: "jenkins@nexus.edu" },
    { name: "Rodriguez Family", role: "Parent", status: "Active", mail: "m.rod@gmail.com" },
    { name: "Leo Rodriguez", role: "Student", status: "Active", mail: "std.0042@nexus.edu" },
  ];

  return (
    <div className="p-10 max-w-6xl mx-auto">
      <header className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-black uppercase tracking-tighter">User Database</h1>
        <button className="bg-emerald-600 text-slate-950 px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2">
          <FaUserPlus /> Provision New User
        </button>
      </header>

      <div className="bg-slate-900 border border-slate-800 rounded-[2rem] overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-800/50 text-slate-500 font-black text-[10px] uppercase tracking-widest">
            <tr>
              <th className="px-8 py-4">Identity</th>
              <th className="px-8 py-4">Security Level</th>
              <th className="px-8 py-4">Network Status</th>
              <th className="px-8 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {users.map((user, i) => (
              <tr key={i} className="hover:bg-emerald-500/5 transition-colors">
                <td className="px-8 py-6">
                  <p className="font-bold">{user.name}</p>
                  <p className="text-[10px] text-slate-500 font-mono">{user.mail}</p>
                </td>
                <td className="px-8 py-6">
                  <span className="px-3 py-1 bg-slate-800 rounded-lg text-[10px] font-black uppercase text-slate-400">
                    {user.role}
                  </span>
                </td>
                <td className="px-8 py-6">
                  <span className="flex items-center gap-2 text-emerald-500 font-black text-[10px] uppercase">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" /> {user.status}
                  </span>
                </td>
                <td className="px-8 py-6 flex gap-4 text-slate-500">
                  <button className="hover:text-emerald-500"><FaUserEdit /></button>
                  <button className="hover:text-rose-500"><FaTrash /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}