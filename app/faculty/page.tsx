import { Award, BookOpen, HeartHandshake, Lightbulb, Users2, WandSparkles } from 'lucide-react';

const staff = [
  ['Early Years Team', 'Specialists in play-based foundations and emotional readiness.', Users2],
  ['Primary Teachers', 'Subject integration, literacy support and homeroom guidance.', BookOpen],
  ['Creative Mentors', 'Arts, music and enrichment experiences that help children express themselves.', WandSparkles],
  ['Student Support', 'Pastoral care, family communication and learner guidance.', HeartHandshake],
] as const;

export default function FacultyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <section className="grid gap-10 lg:grid-cols-[1fr_.95fr] lg:items-center">
        <div>
          <p className="kid-badge bg-blue-100 text-blue-700">Our educators</p>
          <h1 className="mt-5 font-heading text-5xl font-black text-slate-900">Teachers who make elementary learning feel warm, structured and inspiring.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">Our team balances nurturing care with clear academic guidance. Each classroom is designed to help children participate, ask questions and feel proud of progress.</p>
        </div>
        <div className="play-card-3d p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[26px] bg-amber-50 p-6"><Award className="h-7 w-7 text-amber-600" /><p className="mt-4 font-heading text-2xl font-black">Experienced team</p><p className="mt-2 text-sm text-slate-600">Guiding students across all elementary stages.</p></div>
            <div className="rounded-[26px] bg-emerald-50 p-6"><Lightbulb className="h-7 w-7 text-emerald-600" /><p className="mt-4 font-heading text-2xl font-black">Modern teaching</p><p className="mt-2 text-sm text-slate-600">Project-based, child-aware classroom practices.</p></div>
          </div>
        </div>
      </section>
      <section className="mt-16 grid gap-6 md:grid-cols-2">
        {staff.map(([title, text, Icon]) => (
          <div key={title} className="play-card p-7">
            <Icon className="h-7 w-7 text-[#2f6bff]" />
            <h2 className="mt-5 font-heading text-2xl font-black text-slate-900">{title}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
