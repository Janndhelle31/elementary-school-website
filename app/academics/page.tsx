"use client";

import { useState } from 'react';
import { BookText, Brain, PencilRuler, Shapes, Speech, Telescope } from 'lucide-react';

const gradeBands = [
  {
    name: 'Kindergarten',
    focus: 'Play-based discovery',
    summary: 'Children learn through stories, movement, sensory play and routines that build confidence.',
    subjects: ['Phonics & pre-reading', 'Number sense', 'Creative arts', 'Motor skills', 'Social habits'],
  },
  {
    name: 'Grades 1–3',
    focus: 'Foundation years',
    summary: 'Students strengthen reading, writing, numeracy and collaboration through guided projects and engaging classroom activities.',
    subjects: ['Reading & writing', 'Mathematics', 'Science exploration', 'Arts & music', 'Values education'],
  },
  {
    name: 'Grades 4–6',
    focus: 'Independent learning',
    summary: 'Older learners practice research, problem-solving, communication and responsibility in a more structured environment.',
    subjects: ['Literature', 'Mathematics', 'STEM projects', 'Social studies', 'Leadership opportunities'],
  },
];

const programs = [
  ['Reading Studio', 'Daily literacy development with guided reading and writing.', BookText],
  ['Math Lab', 'Hands-on numeracy and problem solving.', Brain],
  ['Maker Projects', 'Build, test and create with simple STEM tools.', Shapes],
  ['Speech & Confidence', 'Class sharing, presentations and communication practice.', Speech],
  ['Arts & Design', 'Creative thinking through drawing, crafting and performance.', PencilRuler],
  ['Discovery Science', 'Simple experiments and curiosity-driven exploration.', Telescope],
] as const;

export default function AcademicsPage() {
  const [selected, setSelected] = useState(gradeBands[0]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <p className="kid-badge bg-amber-100 text-amber-700">Academic life</p>
          <h1 className="mt-5 font-heading text-5xl font-black text-slate-900">Elementary learning that grows with the child.</h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">Choose a grade band to explore how the learning experience changes from early discovery to stronger independence.</p>
          <div className="mt-8 space-y-3">
            {gradeBands.map((band) => (
              <button key={band.name} onClick={() => setSelected(band)} className={`w-full rounded-[26px] border px-5 py-4 text-left transition ${selected.name === band.name ? 'border-blue-200 bg-blue-50 shadow-sm' : 'border-slate-200 bg-white'}`}>
                <p className="font-heading text-xl font-black text-slate-900">{band.name}</p>
                <p className="text-sm text-slate-500">{band.focus}</p>
              </button>
            ))}
          </div>
        </div>
        <div className="play-card-3d p-8 sm:p-10">
          <p className="kid-badge bg-blue-100 text-blue-700">{selected.focus}</p>
          <h2 className="mt-4 font-heading text-4xl font-black text-slate-900">{selected.name}</h2>
          <p className="mt-4 text-base leading-8 text-slate-600">{selected.summary}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {selected.subjects.map((subject) => (
              <div key={subject} className="rounded-[22px] bg-slate-50 px-4 py-4 text-sm font-bold text-slate-700">{subject}</div>
            ))}
          </div>
        </div>
      </div>

      <section className="mt-16">
        <h2 className="font-heading text-3xl font-black text-slate-900">Featured learning programs</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {programs.map(([title, text, Icon]) => (
            <div key={title} className="play-card p-6">
              <div className="inline-flex rounded-2xl bg-blue-100 p-3 text-[#2f6bff]"><Icon className="h-5 w-5" /></div>
              <h3 className="mt-4 font-heading text-2xl font-black">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
