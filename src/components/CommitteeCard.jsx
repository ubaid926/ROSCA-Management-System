'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { useRosca } from '@/context/RoscaContext';
import { Users, Calendar, Coins, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

export default function CommitteeCard({ committee, onOpenPay, onOpenDraw }) {
  const { t, lang } = useLanguage();
  const { user, isAdmin } = useAuth();
  const { joinCommittee } = useRosca();

  const isJoined = committee.members.some((m) => m.id === user?.id);
  const isUrdu = lang === 'ur';
  const name = isUrdu ? (committee.nameUr || committee.name) : committee.name;

  return (
    <div className="mocha-glass mocha-glass-hover rounded-2xl p-6 border border-brown-800/80 flex flex-col justify-between transition-all duration-300 relative group overflow-hidden">
      {/* Glow highlight top bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brown-600 via-brown-400 to-brown-600 opacity-60 group-hover:opacity-100 transition-opacity" />

      <div>
        {/* Status & Draw Badge */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
            committee.status === 'ACTIVE' 
              ? 'bg-emerald-950 text-emerald-300 border border-emerald-800/60' 
              : committee.status === 'RECRUITING'
              ? 'bg-amber-950 text-amber-300 border border-amber-800/60'
              : 'bg-brown-800 text-brown-300'
          }`}>
            {committee.status === 'ACTIVE' ? t('approved') : committee.status === 'RECRUITING' ? t('pending') : t('completed')}
          </span>

          <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-brown-900 text-brown-300 border border-brown-700/60">
            <Sparkles className="w-3 h-3 text-brown-300" />
            {committee.drawType === 'lottery' ? t('lotteryDraw') : t('biddingAuction')}
          </span>
        </div>

        {/* Title & Pool */}
        <h3 className="text-xl font-bold text-brown-100 group-hover:text-brown-200 transition-colors line-clamp-1">
          {name}
        </h3>

        <div className="mt-4 p-4 rounded-xl bg-brown-950/70 border border-brown-800/80 flex items-center justify-between">
          <div>
            <span className="text-[11px] text-brown-400 font-medium block uppercase tracking-wider">{t('totalPoolAmount')}</span>
            <span className="text-xl font-extrabold text-brown-200">
              PKR {committee.totalPool.toLocaleString()}
            </span>
          </div>
          <Coins className="w-8 h-8 text-brown-400 opacity-70" />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mt-4 text-xs">
          <div className="p-3 rounded-lg bg-brown-900/60 border border-brown-800/50">
            <span className="text-brown-400 block text-[10px] uppercase">{t('monthlyInstallment')}</span>
            <span className="font-bold text-brown-100">PKR {committee.monthlyInstallment.toLocaleString()}</span>
          </div>

          <div className="p-3 rounded-lg bg-brown-900/60 border border-brown-800/50">
            <span className="text-brown-400 block text-[10px] uppercase">{t('totalMonths')}</span>
            <span className="font-bold text-brown-100">{committee.totalMonths} {t('month')}</span>
          </div>
        </div>

        {/* Members Progress */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-brown-400 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-brown-300" />
              {t('membersJoined')}
            </span>
            <span className="font-bold text-brown-200">
              {committee.members.length} / {committee.totalMonths}
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-brown-950 overflow-hidden border border-brown-800/50">
            <div
              className="h-full bg-gradient-to-r from-brown-600 to-brown-300 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, (committee.members.length / committee.totalMonths) * 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="mt-6 pt-4 border-t border-brown-800/60 flex items-center justify-between gap-3">
        {isAdmin ? (
          <button
            onClick={() => onOpenDraw && onOpenDraw(committee)}
            className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-brown-600 via-brown-500 to-brown-400 text-brown-950 font-bold text-xs sm:text-sm hover:brightness-110 shadow-brown-glow flex items-center justify-center gap-2 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>{t('runMonthlyDraw')}</span>
          </button>
        ) : isJoined ? (
          <div className="flex items-center gap-2 w-full">
            <span className="px-3 py-2 rounded-xl bg-emerald-950/80 text-emerald-300 border border-emerald-700/50 text-xs font-bold flex items-center gap-1.5 flex-1 justify-center">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {t('alreadyJoined')}
            </span>

            <button
              onClick={() => onOpenPay && onOpenPay(committee)}
              className="px-4 py-2 rounded-xl bg-brown-800 hover:bg-brown-700 text-brown-100 text-xs font-bold border border-brown-600 transition-all"
            >
              {t('payDueNow')}
            </button>
          </div>
        ) : (
          <button
            onClick={() => joinCommittee(committee.id, user)}
            className="w-full py-2.5 px-4 rounded-xl bg-brown-800 hover:bg-brown-700 border border-brown-600 text-brown-100 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
          >
            <span>{t('joinCommittee')}</span>
            <ArrowRight className="w-4 h-4 text-brown-300" />
          </button>
        )}
      </div>
    </div>
  );
}
