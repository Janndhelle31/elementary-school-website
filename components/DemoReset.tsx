'use client';

import { useSession } from 'next-auth/react';
import { useState } from 'react';
import { FiRefreshCw } from 'react-icons/fi';

export default function DemoReset() {
  const { data: session } = useSession();
  const [isResetting, setIsResetting] = useState(false);

  const handleReset = () => {
    if (confirm('Reset all demo data? This will clear any temporary changes you\'ve made.')) {
      setIsResetting(true);
      
      // Clear localStorage (if used)
      Object.keys(localStorage).forEach(key => {
        if (key.startsWith('demo_') || key.startsWith('temp_')) {
          localStorage.removeItem(key);
        }
      });
      
      // Clear sessionStorage
      sessionStorage.clear();
      
      // Reload the page
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    }
  };

  if (!session) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40">
      <button
        onClick={handleReset}
        disabled={isResetting}
        className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-red-700 transition-colors disabled:opacity-50"
        title="Reset demo data (clears all temporary changes)"
      >
        <FiRefreshCw className={`w-4 h-4 ${isResetting ? 'animate-spin' : ''}`} />
        <span>{isResetting ? 'Resetting...' : 'Reset Demo'}</span>
      </button>
      <div className="mt-2 text-xs text-gray-500 dark:text-gray-400 text-center max-w-[120px]">
        Clears all temporary data
      </div>
    </div>
  );
}