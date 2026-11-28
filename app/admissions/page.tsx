"use client";

import { useMemo, useState } from 'react';
import { CheckCircle2, ClipboardList, Mail, School, Send } from 'lucide-react';

const steps = [
  'Choose the grade level that matches your child.',
  'Prepare the required documents and contact details.',
  'Request a campus visit or admissions conversation.',
  'Submit your application package and wait for guidance.',
];

const grades = ['Kindergarten', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6'];

export default function AdmissionsPage() {
  const [childName, setChildName] = useState('');
  const [grade, setGrade] = useState(grades[0]);
  const [notes, setNotes] = useState('');

  const draft = useMemo(
    () => `Admissions Inquiry\nSchool: Nexus Elementary\nChild: ${childName || '[Child name]'}\nInterested grade: ${grade}\nParent notes: ${notes || '[Questions / needs]'}\n`,
    [childName, grade, notes]
  );

  const downloadDraft = () => {
    const blob = new Blob([draft], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nexus-admissions-inquiry.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[1fr_.95fr]">
        <div>
          <p className="kid-badge bg-emerald-100 text-emerald-700">Admissions made clear</p>
          <h1 className="mt-5 font-heading text-5xl font-black text-slate-900">A simple admissions journey for families.</h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">We designed the admissions experience to be easy to understand. Parents can review steps, prepare a draft inquiry and schedule a visit.</p>
          <div className="mt-8 space-y-4">
            {steps.map((step, index) => (
              <div key={step} className="play-card flex gap-4 p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-blue-100 font-heading text-lg font-black text-blue-700">{index + 1}</div>
                <p className="text-sm leading-7 text-slate-600">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="play-card-3d p-8 sm:p-10">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-blue-100 p-3 text-[#2f6bff]"><ClipboardList className="h-5 w-5" /></div>
            <div>
              <h2 className="font-heading text-2xl font-black text-slate-900">Plan your inquiry</h2>
              <p className="text-sm text-slate-500">Download a clean parent inquiry draft.</p>
            </div>
          </div>
          <div className="mt-6 space-y-4">
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-700">Child name</label>
              <input value={childName} onChange={(e) => setChildName(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" placeholder="Enter child name" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-700">Interested grade</label>
              <select value={grade} onChange={(e) => setGrade(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none">
                {grades.map((g) => <option key={g}>{g}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-700">Parent notes or questions</label>
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={5} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" placeholder="Tell us what you'd like to know" />
            </div>
            <button onClick={downloadDraft} className="kid-button kid-button-primary w-full justify-center"><Send className="h-4 w-4" />Download inquiry draft</button>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-[24px] bg-slate-50 p-4 text-center"><School className="mx-auto h-5 w-5 text-blue-600" /><p className="mt-2 text-xs font-bold text-slate-600">Campus visits</p></div>
            <div className="rounded-[24px] bg-slate-50 p-4 text-center"><Mail className="mx-auto h-5 w-5 text-pink-500" /><p className="mt-2 text-xs font-bold text-slate-600">Parent inquiry</p></div>
            <div className="rounded-[24px] bg-slate-50 p-4 text-center"><CheckCircle2 className="mx-auto h-5 w-5 text-emerald-500" /><p className="mt-2 text-xs font-bold text-slate-600">Guided process</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
