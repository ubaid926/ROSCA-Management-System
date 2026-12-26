'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { ShieldAlert, Lock } from 'lucide-react';

export default function AdminGuard({ children }) {
  const { user, isAdmin, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) {
      // Redirect non-admin users to member dashboard or login
      const timer = setTimeout(() => {
        if (!user) {
          router.push('/login');
        } else {
          router.push('/dashboard');
        }
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [user, isAdmin, loading, router]);

  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen bg-brown-950 flex items-center justify-center p-6 text-center">
        <div className="mocha-glass p-8 rounded-3xl border border-brown-700/80 max-w-md w-full shadow-2xl space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-amber-950/80 text-amber-400 border border-amber-800 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-extrabold text-brown-100">Access Denied (403)</h2>
          <p className="text-xs text-brown-400">
            Admin dashboard is strictly reserved for Admin accounts only. You do not have permission to access this page.
          </p>
          <p className="text-[11px] text-brown-500 font-semibold animate-pulse">
            Redirecting to member dashboard...
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
