'use client';

import { useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { demoData } from '@/lib/demoData';

export function useSessionClear() {
  const { data: session } = useSession();

  useEffect(() => {
    const handleBeforeUnload = () => {
      if (session?.user?.email) {
        // Clear temporary data when tab/window is closed
        demoData.clearSession(session.user.email);
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [session]);

  return null;
}