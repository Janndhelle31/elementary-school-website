import Link from 'next/link';
import { ArrowRight, ShieldCheck, Users, GraduationCap } from 'lucide-react';

const portals = [
  {
    title: 'Teacher workspace',
    text: 'Manage classes, attendance, lesson flow and student progress.',
    href: '/portal/faculty',
    icon: GraduationCap,
    tone: 'bg-blue-100 text-blue-700',
  },
  {
    title: 'Parent workspace',
    text: 'Check updates, student information, events and school communication.',
    href: '/portal/parent',
    icon: Users,
    tone: 'bg-rose-100 text-rose-600',
  },
  {
    title: 'Admin workspace',
    text: 'Monitor operations, users, reporting and school-wide management.',
    href: '/portal/admin',
    icon: ShieldCheck,
    tone: 'bg-emerald-100 text-emerald-700',
  },
];

export default function DashboardEntry() {
  return (
    <div className="dashboard-shell min-h-screen px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <p className="kid-badge bg-slate-200 text-slate-700">School workspaces</p>
          <h1 className="mt-5 font-heading text-5xl font-black text-slate-900">Professional dashboards for each school role.</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">While the public website is welcoming and child-friendly, the internal workspaces are clean, efficient and built for practical school operations.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {portals.map((portal) => (
            <Link key={portal.title} href={portal.href} className="dashboard-card block p-7 transition hover:-translate-y-1">
              <div className={`inline-flex rounded-2xl p-4 ${portal.tone}`}><portal.icon className="h-6 w-6" /></div>
              <h2 className="mt-5 font-heading text-2xl font-black text-slate-900">{portal.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{portal.text}</p>
              <div className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-slate-900">Enter workspace <ArrowRight className="h-4 w-4" /></div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
