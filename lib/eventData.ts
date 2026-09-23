// lib/eventData.ts

export interface SchoolEvent {
  slug: string;
  date: string; // YYYY-MM-DD
  title: string;
  time: string;
  location: string;
  category: "Academic" | "Holiday" | "Community";
  type: "blue" | "rose" | "emerald";
  description: string;
}

const events: SchoolEvent[] = [
  {
    slug: 'mid-term-showcase',
    date: "2026-02-14",
    title: "Mid-Term Project Showcase",
    time: "09:00 AM - 03:00 PM",
    location: "Main Auditorium & Nexus Hall",
    category: "Academic",
    type: "blue",
    description: "Our biannual showcase where students present their interdisciplinary projects. This term focuses on 'Sustainability in Urban Design'."
  },
  {
    slug: 'staff-day',
    date: "2026-02-20",
    title: "Staff Development Day",
    time: "Full Day",
    location: "Campus-wide",
    category: "Holiday",
    type: "rose",
    description: "A professional development day for educators. There are no classes for students on this day."
  },
  {
    slug: 'spring-break',
    date: "2026-03-01",
    title: "Spring Break Starts",
    time: "One Week",
    location: "Campus-wide",
    category: "Holiday",
    type: "rose",
    description: "The official start of the spring holiday. Campus will be closed to students."
  },
  {
    slug: 'spring-arts',
    date: "2026-03-05",
    title: "Spring Arts Festival",
    time: "05:00 PM - 08:00 PM",
    location: "East Wing Gardens",
    category: "Community",
    type: "emerald",
    description: "Join us for an evening of musical performances, live pottery demonstrations, and our student gallery opening."
  }
];

export const eventRegistry: SchoolEvent[] = events.sort(
  (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
);