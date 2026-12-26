'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { Lock, Mail, Coins } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const { t } = useLanguage();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    const role = email.trim() === 'admin@rosca.com' ? 'ADMIN' : 'USER';
    const loggedUser = login(email, password, role);
    if (loggedUser.role === 'ADMIN') {
      router.push('/admin/dashboard');
    } else {
      router.push('/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-brown-950">
      <Navbar />

      <div className="flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="mocha-glass rounded-3xl border border-brown-700/80 max-w-md w-full p-6 sm:p-8 shadow-2xl relative">
          
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brown-700 via-brown-500 to-brown-300 p-0.5 mx-auto shadow-brown-glow mb-3">
              <div className="w-full h-full bg-brown-900 rounded-[14px] flex items-center justify-center">
                <Coins className="w-6 h-6 text-brown-300" />
              </div>
            </div>
            <h1 className="text-2xl font-extrabold text-brown-100">{t('loginTitle')}</h1>
            <p className="text-xs text-brown-400 mt-1">{t('appSubTitle')}</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-brown-300 mb-1">
                {t('emailLabel')}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-brown-500 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-brown-950/80 border border-brown-800 text-brown-100 text-sm focus:outline-none focus:border-brown-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-brown-300 mb-1">
                {t('passwordLabel')}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-brown-500 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-brown-950/80 border border-brown-800 text-brown-100 text-sm focus:outline-none focus:border-brown-400"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brown-600 via-brown-500 to-brown-400 text-brown-950 font-extrabold text-sm hover:brightness-110 shadow-brown-glow transition-all mt-4"
            >
              {t('login')}
            </button>
          </form>

          <p className="text-center text-xs text-brown-400 mt-6">
            {t('dontHaveAccount')}{' '}
            <Link href="/signup" className="text-brown-300 font-bold hover:underline">
              {t('signup')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
