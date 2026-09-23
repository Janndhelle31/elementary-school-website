'use client';

import { useSession, signOut } from 'next-auth/react';
import { useEffect } from 'react';
import { demoData } from '@/lib/demoData';
import { useRouter } from 'next/navigation';

export default function LogoutHandler() {
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    const handleLogout = async () => {
      if (session?.user?.email) {
        // Clear session data before logout
        demoData.clearSession(session.user.email);
      }
    };

    // Listen for custom logout event
    const handleCustomLogout = () => {
      handleLogout().then(() => {
        signOut({ callbackUrl: '/' });
      });
    };

    window.addEventListener('custom-logout', handleCustomLogout);

    return () => {
      window.removeEventListener('custom-logout', handleCustomLogout);
    };
  }, [session, router]);

  // Also handle regular signOut with cleanup
  useEffect(() => {
    const originalSignOut = signOut;
    
    const enhancedSignOut = async (options?: any) => {
      if (session?.user?.email) {
        demoData.clearSession(session.user.email);
      }
      await originalSignOut(options);
    };

    // Override signOut globally
    (window as any).enhancedSignOut = enhancedSignOut;

    return () => {
      delete (window as any).enhancedSignOut;
    };
  }, [session]);

  return null;
}