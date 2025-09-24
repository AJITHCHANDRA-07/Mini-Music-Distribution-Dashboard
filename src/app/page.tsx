'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ThemeWrapper from '@/components/ThemeWrapper';

function HomeContent() {
  const router = useRouter();

  useEffect(() => {
    // Check if user is already logged in
    const session = localStorage.getItem('musicDashboardSession');
    
    if (session) {
      try {
        const sessionData = JSON.parse(session);
        // Check if session is still valid (not expired)
        if (new Date(sessionData.expiresAt) > new Date()) {
          router.push('/dashboard');
          return;
        } else {
          // Session expired, remove it
          localStorage.removeItem('musicDashboardSession');
        }
      } catch (error) {
        // Invalid session data, remove it
        localStorage.removeItem('musicDashboardSession');
      }
    }
    
    // Redirect to login if no valid session
    router.push('/login');
  }, [router]);

  // Show loading while redirecting
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full mb-4 shadow-lg">
          <svg className="w-8 h-8 text-purple-600 animate-pulse" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-white mb-2">MusicDist</h1>
        <p className="text-purple-200">Loading...</p>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <ThemeWrapper>
      <HomeContent />
    </ThemeWrapper>
  );
}
