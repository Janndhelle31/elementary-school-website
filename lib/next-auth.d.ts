import NextAuth from "next-auth"

declare module "next-auth" {
  interface User {
    role: string
    teacherId?: string
    studentId?: string
  }

  interface Session {
    user: {
      id: string
      name?: string | null
      email?: string | null
      image?: string | null
      role: string
      teacherId?: string
      studentId?: string
    }
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: string
    teacherId?: string
    studentId?: string
  }
}