'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { Globe, ShieldCheck, UserCheck, LogOut, Menu, X, Sparkles, Coins } from 'lucide-react';

export default function Navbar({ toggleSidebar }) {
  const { user, logout, switchRole, isAdmin } = useAuth();
  const { lang, toggleLanguage, t } = useLanguage();
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full mocha-glass border-b border-brown-800/60 shadow-lg backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Left Side: Brand Logo & Mobile Trigger */}
        <div className="flex items-center gap-4">
          {toggleSidebar && (
            <button
              onClick={toggleSidebar}
              className="lg:hidden p-2 rounded-lg bg-brown-900 border border-brown-800 text-brown-100 hover:text-brown-300 transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
          )}
          
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-brown-800 via-brown-600 to-brown-300 p-0.5 shadow-brown-glow group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-brown-950 rounded-[10px] flex items-center justify-center">
                <Coins className="w-6 h-6 text-brown-300 group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div>
              <span className="text-xl font-extrabold bg-gradient-to-r from-brown-100 via-brown-200 to-brown-300 bg-clip-text text-transparent tracking-wide">
                {t('appName')}
              </span>
              <span className="block text-[10px] text-brown-400 font-medium tracking-wider uppercase">
                {t('appSubTitle')}
              </span>
            </div>
          </Link>
        </div>

        {/* Right Side Controls */}
        <div className="flex items-center gap-3 sm:gap-4">
          
          {/* Language Toggle Button */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-brown-900/90 border border-brown-700/80 text-brown-100 text-xs sm:text-sm font-semibold hover:border-brown-300 hover:text-brown-300 hover:shadow-brown-glow transition-all duration-200"
            title="Switch Language / زبان تبدیل کریں"
          >
            <Globe className="w-4 h-4 text-brown-300 animate-pulse" />
            <span>{lang === 'en' ? 'اردو' : 'English'}</span>
          </button>

          {user ? (
            <>
              {/* User Profile Pill */}
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-3 p-1.5 pr-3 rounded-full bg-brown-900/90 border border-brown-800 hover:border-brown-600 transition-all"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-8 h-8 rounded-full object-cover ring-2 ring-brown-400/50"
                  />
                  <div className="hidden sm:block text-left text-xs">
                    <p className="font-semibold text-brown-100 leading-tight">{user.name}</p>
                    <p className="text-[10px] text-brown-400">{isAdmin ? 'Admin' : 'Member'}</p>
                  </div>
                </button>

                {/* Dropdown Menu */}
                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-brown-950 border border-brown-700/80 shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2">
                    <div className="p-3 border-b border-brown-800">
                      <p className="text-sm font-bold text-brown-100">{user.name}</p>
                      <p className="text-xs text-brown-400 truncate">{user.email}</p>
                      <div className="mt-2 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-brown-800 text-brown-200">
                        {isAdmin ? <ShieldCheck className="w-3 h-3 text-amber-400" /> : <UserCheck className="w-3 h-3 text-emerald-400" />}
                        {isAdmin ? t('admin') : t('user')}
                      </div>
                    </div>

                    <div className="py-1">
                      <Link
                        href={isAdmin ? '/admin/dashboard' : '/dashboard'}
                        onClick={() => setUserMenuOpen(false)}
                        className="block px-3 py-2 text-xs text-brown-200 rounded-lg hover:bg-brown-850 hover:text-brown-100"
                      >
                        {t('dashboard')}
                      </Link>

                      <button
                        onClick={() => {
                          logout();
                          setUserMenuOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 text-xs text-red-400 rounded-lg hover:bg-red-950/40 flex items-center gap-2 mt-1"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>{t('logout')}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2 sm:gap-3">
              <Link
                href="/login"
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-brown-200 hover:text-brown-100 hover:bg-brown-900 transition-all"
              >
                {t('login')}
              </Link>
              <Link
                href="/signup"
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-brown-600 via-brown-500 to-brown-400 text-brown-950 hover:brightness-110 shadow-brown-glow transition-all"
              >
                {t('signup')}
              </Link>
            </div>
          )}

        </div>
      </div>
    </header>
  );
}
