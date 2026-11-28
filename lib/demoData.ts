// lib/demoData.ts
import { faker } from '@faker-js/faker';

// --- INTERFACES ---

export interface Student {
  id: string;
  name: string;
  grade: string;
  age: number;
  email: string;
  phone: string;
  address: string;
  enrolledDate: string;
  parentName: string;
  parentEmail: string;
  emergencyContact: string;
  photo?: string;
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  gradeLevel: string;
  hireDate: string;
  education: string;
  experience: string;
  bio: string;
  photo?: string;
}

export interface Grade {
  id: string;
  studentId: string;
  studentName: string;
  subject: string;
  teacherId: string;
  teacherName: string;
  quarter1: number;
  quarter2: number;
  quarter3: number;
  quarter4: number;
  finalGrade: number;
  attendance: number;
  comments: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
  category: string;
  priority: 'low' | 'medium' | 'high';
}

export interface Class {
  id: string;
  name: string;
  gradeLevel: string;
  subject: string;
  teacherId: string;
  teacherName: string;
  schedule: string;
  room: string;
  students: string[];
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  category: string;
  catId: string;
  type: 'blue' | 'rose' | 'emerald' | 'orange';
  content: string;
}

export interface SessionData {
  email: string;
  createdAt: string;
  lastActiveAt: string;
}

// --- DATA ENGINE ---

class DemoData {
  private students: Map<string, Student> = new Map();
  private teachers: Map<string, Teacher> = new Map();
  private grades: Map<string, Grade> = new Map();
  private announcements: Map<string, Announcement> = new Map();
  private classes: Map<string, Class> = new Map();
  private sessionTemporaryData: Map<string, Map<string, any>> = new Map();
  private sessions: Map<string, SessionData> = new Map();

  private catMapping: Record<string, { id: string; type: 'blue' | 'rose' | 'emerald' | 'orange' }> = {
    'Academic': { id: '1', type: 'blue' },
    'Holiday': { id: '2', type: 'rose' },
    'General': { id: '3', type: 'emerald' },
    'Events': { id: '3', type: 'emerald' },
    'Sports': { id: '3', type: 'emerald' },
    'Parent': { id: '4', type: 'orange' },
  };

  constructor() {
    // CRITICAL: Set seed so Server and Client generate the same data
    faker.seed(123);
    this.initializeDemoData();
  }

  private initializeDemoData() {
    // 1. Generate Students
    const studentsArr: Student[] = Array.from({ length: 50 }, (_, i) => ({
      id: `STU${1000 + i}`,
      name: faker.person.fullName(),
      grade: faker.helpers.arrayElement(['K', '1st', '2nd', '3rd', '4th', '5th']),
      age: faker.number.int({ min: 5, max: 11 }),
      email: faker.internet.email(),
      phone: faker.phone.number(),
      address: faker.location.streetAddress(),
      enrolledDate: faker.date.past({ years: 3 }).toISOString().split('T')[0],
      parentName: faker.person.fullName(),
      parentEmail: faker.internet.email(),
      emergencyContact: faker.phone.number(),
      photo: `https://api.dicebear.com/7.x/avataaars/svg?seed=student${i}`,
    }));

    // 2. Generate Teachers
    const teachersArr: Teacher[] = Array.from({ length: 15 }, (_, i) => ({
      id: `TCH${100 + i}`,
      name: faker.person.fullName(),
      email: faker.internet.email(),
      phone: faker.phone.number(),
      subject: faker.helpers.arrayElement(['Math', 'English', 'Science', 'History', 'Art', 'Music', 'PE']),
      gradeLevel: faker.helpers.arrayElement(['K-2', '3-5', 'K-5']),
      hireDate: faker.date.past({ years: 10 }).toISOString().split('T')[0],
      education: faker.helpers.arrayElement(['M.Ed', 'B.Ed', 'Ph.D in Education']),
      experience: `${faker.number.int({ min: 3, max: 25 })} years`,
      bio: faker.lorem.paragraph(),
      photo: `https://api.dicebear.com/7.x/avataaars/svg?seed=teacher${i}`,
    }));

    // 3. Generate Announcements (Deterministic dates for Feb 2026)
    const announcementsArr: Announcement[] = Array.from({ length: 12 }, (_, i) => {
      const category = faker.helpers.arrayElement(['General', 'Academic', 'Events', 'Sports', 'Parent']);
      const day = (i % 28) + 1;
      const dateStr = `2026-02-${day < 10 ? '0' + day : day}`;

      return {
        id: `ANN${100 + i}`,
        title: i === 0 ? "Mid-Term Project Showcase" : faker.lorem.sentence({ min: 3, max: 6 }),
        content: faker.lorem.paragraphs(1),
        date: dateStr,
        author: faker.person.fullName(),
        category,
        priority: faker.helpers.arrayElement(['low', 'medium', 'high']),
      };
    });

    // 4. Generate Classes
    const classesArr: Class[] = teachersArr.map((teacher, i) => ({
      id: `CLS${200 + i}`,
      name: `${teacher.subject} - ${teacher.gradeLevel}`,
      gradeLevel: teacher.gradeLevel,
      subject: teacher.subject,
      teacherId: teacher.id,
      teacherName: teacher.name,
      schedule: faker.helpers.arrayElement(['Mon/Wed 9-10AM', 'Tue/Thu 10-11AM', 'Mon-Fri 1-2PM']),
      room: `Room ${faker.number.int({ min: 101, max: 215 })}`,
      students: studentsArr.slice(i * 3, i * 3 + 15).map(s => s.id),
    }));

    // Store in Maps
    studentsArr.forEach(s => this.students.set(s.id, s));
    teachersArr.forEach(t => this.teachers.set(t.id, t));
    announcementsArr.forEach(a => this.announcements.set(a.id, a));
    classesArr.forEach(c => this.classes.set(c.id, c));
  }

  // --- SESSION MANAGEMENT ---

  public createSession(email: string): SessionData {
    const now = new Date().toISOString();
    const session: SessionData = {
      email,
      createdAt: now,
      lastActiveAt: now,
    };
    this.sessions.set(email, session);
    // Initialize per-session temp data bucket
    if (!this.sessionTemporaryData.has(email)) {
      this.sessionTemporaryData.set(email, new Map());
    }
    return session;
  }

  public getSession(email: string): SessionData | undefined {
    return this.sessions.get(email);
  }

  public hasSession(email: string): boolean {
    return this.sessions.has(email);
  }

  public touchSession(email: string): void {
    const session = this.sessions.get(email);
    if (session) {
      session.lastActiveAt = new Date().toISOString();
      this.sessions.set(email, session);
    }
  }

  public clearSession(email: string): void {
    this.sessions.delete(email);
    this.sessionTemporaryData.delete(email);
  }

  public clearAllSessions(): void {
    this.sessions.clear();
    this.sessionTemporaryData.clear();
  }

  public getAllSessions(): SessionData[] {
    return Array.from(this.sessions.values());
  }

  // --- SESSION TEMP DATA ---

  public setSessionData(email: string, key: string, value: any): void {
    if (!this.sessionTemporaryData.has(email)) {
      this.sessionTemporaryData.set(email, new Map());
    }
    this.sessionTemporaryData.get(email)!.set(key, value);
  }

  public getSessionData(email: string, key: string): any {
    return this.sessionTemporaryData.get(email)?.get(key);
  }

  // --- CALENDAR PUBLIC METHODS ---

  public getAllCalendarEvents(): CalendarEvent[] {
    const announcementEvents: CalendarEvent[] = Array.from(this.announcements.values()).map(ann => {
      const meta = this.catMapping[ann.category] || { id: '3', type: 'emerald' as const };
      return {
        id: ann.id,
        title: ann.title,
        date: ann.date,
        category: ann.category,
        catId: meta.id,
        type: meta.type,
        content: ann.content
      };
    });

    const holidays: CalendarEvent[] = [
      { id: 'H1', title: 'Spring Break', date: '2026-03-01', category: 'Holiday', catId: '2', type: 'rose', content: 'Campus Closed' },
      { id: 'H2', title: 'Staff Development Day', date: '2026-02-20', category: 'Holiday', catId: '2', type: 'rose', content: 'No classes' },
    ];

    return [...announcementEvents, ...holidays].sort((a, b) =>
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  }

  public getEventsByCatId(catId: string): CalendarEvent[] {
    return this.getAllCalendarEvents().filter(e => e.catId === catId);
  }

  public getEventBySlug(slug: string): CalendarEvent | undefined {
    const slugify = (text: string) => text.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
    return this.getAllCalendarEvents().find(e => slugify(e.title) === slug);
  }

  // --- DATA GETTERS ---

  public getAllStudents() { return Array.from(this.students.values()); }
  public getAllTeachers() { return Array.from(this.teachers.values()); }
  public getAllAnnouncements() { return Array.from(this.announcements.values()); }
  public getAllClasses() { return Array.from(this.classes.values()); }
  public getStudentById(id: string) { return this.students.get(id); }
  public getTeacherById(id: string) { return this.teachers.get(id); }
}

// Export Singleton
export const demoData = new DemoData();

// --- AUTH UTILS ---

export const DEMO_CREDENTIALS = {
  admin: { email: 'admin@school.edu', password: 'admin123', role: 'admin', name: 'Admin User' },
  teacher: { email: 'teacher@school.edu', password: 'teacher123', role: 'teacher', name: 'Jane Smith', teacherId: 'TCH100' },
  student: { email: 'student@school.edu', password: 'student123', role: 'student', name: 'John Doe', studentId: 'STU1000' },
};

export function verifyCredentials(email: string, password: string) {
  const user = Object.values(DEMO_CREDENTIALS).find(
    cred => cred.email === email && cred.password === password
  );
  return user || null;
}