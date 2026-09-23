import { NextResponse } from 'next/server';
 
export function middleware() {
  // During demo mode, we allow all requests to pass through
  return NextResponse.next();
}

// This "matcher" tells Next.js which pages to watch. 
// We are excluding dashboard and portal so they don't redirect to /api/auth/signin
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|dashboard|portal).*)',
  ],
};