import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { DEMO_CREDENTIALS, verifyCredentials, demoData } from './demoData';

declare module 'next-auth' {
  interface User {
    role: string;
    teacherId?: string;
    studentId?: string;
  }
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role: string;
      teacherId?: string;
      studentId?: string;
    }
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
     async authorize(credentials) {
  if (!credentials?.email || !credentials?.password) return null;
  
  const user = verifyCredentials(credentials.email, credentials.password);
  if (!user) return null;

  // Create session in demo data
  const sessionId = credentials.email;
  demoData.createSession(sessionId);

  // Return user with proper typing
  return {
    id: sessionId,
    email: user.email,
    name: user.name,
    role: user.role,
    // Cast to include optional properties
    ...(user as any).teacherId && { teacherId: (user as any).teacherId },
    ...(user as any).studentId && { studentId: (user as any).studentId },
  };
},
    }),
  ],
  session: {
    strategy: 'jwt',
    maxAge: 24 * 60 * 60, // 24 hours
  },
  pages: {
    signIn: '/login',
    signOut: '/login',
    error: '/login',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.teacherId = user.teacherId;
        token.studentId = user.studentId;
      }
      return token;
    },
    async session({ session, token }) {
      if (session?.user) {
        session.user.role = token.role as string;
        session.user.teacherId = token.teacherId as string;
        session.user.studentId = token.studentId as string;
      }
      return session;
    },
  },
};