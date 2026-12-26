'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import {
  LayoutDashboard,
  Layers,
  CheckCircle2,
  Trophy,
  PlusCircle,
  CreditCard,
  History,
  ShieldAlert,
  UserCheck,
  X
} from 'lucide-react';

export default function Sidebar({ isOpen, onClose }) {
  const pathname = usePathname();
  const { isAdmin } = useAuth();
  const { t, isRtl } = useLanguage();

  const adminLinks = [
    { href: '/admin/dashboard', label: t('navOverview'), icon: LayoutDashboard },
    { href: '/admin/committees', label: t('navCommittees'), icon: Layers },
    { href: '/admin/payments', label: t('navPayments'), icon: CheckCircle2 },
    { href: '/admin/draws', label: t('navDraws'), icon: Trophy },
  ];

  const userLinks = [
    { href: '/dashboard', label: t('navOverview'), icon: LayoutDashboard },
    { href: '/my-committees', label: t('navMyCommittees'), icon: Layers },
    { href: '/payments', label: t('navPayInstallment'), icon: CreditCard },
    { href: '/my-payouts', label: t('navMyPayouts'), icon: History },
  ];

  const links = isAdmin ? adminLinks : userLinks;

  return (
    <>
      {/* Backdrop for mobile */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-brown-950/80 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed lg:static top-0 bottom-0 ${isRtl ? 'right-0 border-l' : 'left-0 border-r'} z-50 w-64 mocha-glass border-brown-800/80 flex flex-col justify-between transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : isRtl ? 'translate-x-full lg:translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-5">
          {/* Header Mobile close button */}
          <div className="flex items-center justify-between lg:hidden mb-6">
            <span className="text-xs font-bold text-brown-300 uppercase tracking-widest">
              {isAdmin ? t('admin') : t('user')} Navigation
            </span>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-brown-400 hover:text-brown-100 hover:bg-brown-900"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Mode Pill */}
          <div className="mb-6 p-3 rounded-xl bg-brown-900/90 border border-brown-800 flex items-center gap-3">
            <div className={`p-2 rounded-lg ${isAdmin ? 'bg-amber-900/60 text-amber-300' : 'bg-emerald-950 text-emerald-300'}`}>
              {isAdmin ? <ShieldAlert className="w-5 h-5" /> : <UserCheck className="w-5 h-5" />}
            </div>
            <div>
              <p className="text-[10px] text-brown-400 font-medium uppercase tracking-wider">{t('activeRole')}</p>
              <p className="text-sm font-bold text-brown-100">{isAdmin ? t('admin') : t('user')}</p>
            </div>
          </div>

          {/* Nav List */}
          <nav className="space-y-1.5">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-brown-800 to-brown-700 text-brown-100 shadow-brown-glow font-bold border border-brown-600/50'
                      : 'text-brown-300 hover:text-brown-100 hover:bg-brown-900/60'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-brown-300' : 'text-brown-400'}`} />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer info box */}
        <div className="p-5 border-t border-brown-800/80">
          <div className="p-3 rounded-xl bg-brown-900/40 border border-brown-800/50 text-[11px] text-brown-400 text-center">
            <p className="font-semibold text-brown-300">Kafala ROSCA v1.0</p>
            <p className="mt-0.5">Urdu & English Supported</p>
          </div>
        </div>
      </aside>
    </>
  );
}
