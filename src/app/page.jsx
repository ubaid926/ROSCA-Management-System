'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import CommitteeCard from '@/components/CommitteeCard';
import CreateCommitteeModal from '@/components/CreateCommitteeModal';
import PaymentModal from '@/components/PaymentModal';
import AuctionModal from '@/components/AuctionModal';
import { useLanguage } from '@/context/LanguageContext';
import { useRosca } from '@/context/RoscaContext';
import { useAuth } from '@/context/AuthContext';
import {
  Coins,
  ShieldCheck,
  TrendingUp,
  Globe,
  Sparkles,
  ArrowRight,
  Plus,
  Users,
  CheckCircle2,
  Lock
} from 'lucide-react';

export default function LandingPage() {
  const { t } = useLanguage();
  const { committees } = useRosca();
  const { user, isAdmin } = useAuth();

  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [selectedPayCommittee, setSelectedPayCommittee] = useState(null);
  const [selectedDrawCommittee, setSelectedDrawCommittee] = useState(null);

  return (
    <div className="min-h-screen flex flex-col bg-brown-950">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full overflow-hidden">
        {/* Background Glow Orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brown-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="text-center relative z-10 max-w-3xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brown-900/90 border border-brown-700/80 text-brown-300 text-xs font-semibold mb-6 shadow-brown-glow">
            <Sparkles className="w-3.5 h-3.5 text-brown-300 animate-spin" style={{ animationDuration: '6s' }} />
            <span>Kafala ROSCA Management System</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl font-extrabold text-brown-100 tracking-tight leading-tight">
            {t('heroTitle')}
          </h1>

          {/* Description */}
          <p className="mt-6 text-base sm:text-lg text-brown-300 font-normal leading-relaxed">
            {t('heroDesc')}
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={user ? (isAdmin ? '/admin/dashboard' : '/dashboard') : '/login'}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-brown-600 via-brown-500 to-brown-400 text-brown-950 font-extrabold text-sm sm:text-base hover:brightness-110 shadow-brown-glow flex items-center gap-2 transition-all transform hover:-translate-y-0.5"
            >
              <span>{user ? t('dashboard') : t('getStarted')}</span>
              <ArrowRight className="w-5 h-5" />
            </Link>

            {isAdmin && (
              <button
                onClick={() => setCreateModalOpen(true)}
                className="px-6 py-4 rounded-2xl mocha-glass border border-brown-600 text-brown-100 font-bold text-sm sm:text-base hover:bg-brown-850 flex items-center gap-2 transition-all"
              >
                <Plus className="w-5 h-5 text-brown-300" />
                <span>{t('createNewCommittee')}</span>
              </button>
            )}
          </div>
        </div>

        {/* Demo Quick Banner / Stats Row */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="mocha-glass p-6 rounded-2xl border border-brown-800/80 text-center">
            <Coins className="w-8 h-8 text-brown-300 mx-auto mb-2" />
            <p className="text-2xl font-extrabold text-brown-100">PKR 1.9M+</p>
            <p className="text-xs text-brown-400 mt-1">{t('totalPoolVolume')}</p>
          </div>

          <div className="mocha-glass p-6 rounded-2xl border border-brown-800/80 text-center">
            <Users className="w-8 h-8 text-brown-300 mx-auto mb-2" />
            <p className="text-2xl font-extrabold text-brown-100">100% Transparent</p>
            <p className="text-xs text-brown-400 mt-1">{t('feat1')}</p>
          </div>

          <div className="mocha-glass p-6 rounded-2xl border border-brown-800/80 text-center">
            <Globe className="w-8 h-8 text-brown-300 mx-auto mb-2" />
            <p className="text-2xl font-extrabold text-brown-100">English & اردو</p>
            <p className="text-xs text-brown-400 mt-1">{t('feat3')}</p>
          </div>
        </div>
      </section>

      {/* Committees Grid Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-brown-100">{t('exploreCommittees')}</h2>
            <p className="text-xs text-brown-400">Join verified savings circles or monitor progress</p>
          </div>

          {isAdmin && (
            <button
              onClick={() => setCreateModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-brown-800 hover:bg-brown-700 text-brown-100 border border-brown-600 text-xs font-bold flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4 text-brown-300" />
              <span>{t('createNewCommittee')}</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {committees.map((committee) => (
            <CommitteeCard
              key={committee.id}
              committee={committee}
              onOpenPay={(c) => setSelectedPayCommittee(c)}
              onOpenDraw={(c) => setSelectedDrawCommittee(c)}
            />
          ))}
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-t border-brown-900">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-brown-100">{t('howItWorks')}</h2>
          <p className="text-xs text-brown-400 mt-2">Simple 3-step ROSCA / Bisi Management</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="mocha-glass p-8 rounded-3xl border border-brown-800 text-center relative">
            <div className="w-12 h-12 rounded-2xl bg-brown-800 text-brown-200 border border-brown-600 flex items-center justify-center mx-auto mb-4 font-bold text-lg">
              1
            </div>
            <h3 className="text-lg font-bold text-brown-100">{t('step1Title')}</h3>
            <p className="text-xs text-brown-400 mt-2 leading-relaxed">{t('step1Desc')}</p>
          </div>

          <div className="mocha-glass p-8 rounded-3xl border border-brown-800 text-center relative">
            <div className="w-12 h-12 rounded-2xl bg-brown-800 text-brown-200 border border-brown-600 flex items-center justify-center mx-auto mb-4 font-bold text-lg">
              2
            </div>
            <h3 className="text-lg font-bold text-brown-100">{t('step2Title')}</h3>
            <p className="text-xs text-brown-400 mt-2 leading-relaxed">{t('step2Desc')}</p>
          </div>

          <div className="mocha-glass p-8 rounded-3xl border border-brown-800 text-center relative">
            <div className="w-12 h-12 rounded-2xl bg-brown-800 text-brown-200 border border-brown-600 flex items-center justify-center mx-auto mb-4 font-bold text-lg">
              3
            </div>
            <h3 className="text-lg font-bold text-brown-100">{t('step3Title')}</h3>
            <p className="text-xs text-brown-400 mt-2 leading-relaxed">{t('step3Desc')}</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-8 border-t border-brown-900 text-center text-xs text-brown-500">
        <div className="max-w-7xl mx-auto px-4">
          <p>© 2026 Kafala ROSCA System. All rights reserved. Urdu & English Bilingual Support.</p>
        </div>
      </footer>

      {/* Modals */}
      <CreateCommitteeModal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
      />

      <PaymentModal
        committee={selectedPayCommittee}
        isOpen={!!selectedPayCommittee}
        onClose={() => setSelectedPayCommittee(null)}
      />

      <AuctionModal
        committee={selectedDrawCommittee}
        isOpen={!!selectedDrawCommittee}
        onClose={() => setSelectedDrawCommittee(null)}
      />
    </div>
  );
}
