import { HeartHandshake, School, Sparkles, Trophy, Trees, Users } from 'lucide-react';

const values = [
  ['Child-first learning', 'We build classrooms around confidence, curiosity and connection.', Sparkles],
  ['Caring community', 'Children, teachers and parents work as one learning community.', HeartHandshake],
  ['Strong foundations', 'Literacy, numeracy and character development remain central.', Trophy],
  ['Healthy environment', 'Safe spaces, movement and joyful school routines matter every day.', Trees],
] as const;

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <section className="grid gap-10 lg:grid-cols-[1fr_.95fr] lg:items-center">
        <div>
          <p className="kid-badge bg-blue-100 text-blue-700">About Nexus Elementary</p>
          <h1 className="mt-5 font-heading text-5xl font-black text-slate-900">A joyful elementary school built for confident beginnings.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">Nexus Elementary combines a child-friendly environment with a modern academic approach. We help students learn how to read, think, question, create and collaborate in ways that feel exciting and supportive.</p>
        </div>
        <div className="play-card-3d p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[28px] bg-blue-50 p-6">
              <School className="h-8 w-8 text-blue-600" />
              <p className="mt-4 font-heading text-2xl font-black">Kinder–G6</p>
              <p className="mt-2 text-sm text-slate-600">A complete elementary journey.</p>
            </div>
            <div className="rounded-[28px] bg-pink-50 p-6">
              <Users className="h-8 w-8 text-pink-500" />
              <p className="mt-4 font-heading text-2xl font-black">Family-centered</p>
              <p className="mt-2 text-sm text-slate-600">Clear parent communication and support.</p>
            </div>
            <div className="rounded-[28px] bg-amber-50 p-6 sm:col-span-2">
              <p className="text-sm font-bold leading-7 text-slate-600">Our goal is simple: make school a place where children feel safe enough to try, supported enough to grow and inspired enough to love learning.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {values.map(([title, text, Icon]) => (
          <div key={title} className="play-card-3d p-7">
            <Icon className="h-8 w-8 text-[#2f6bff]" />
            <h3 className="mt-5 font-heading text-2xl font-black">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
