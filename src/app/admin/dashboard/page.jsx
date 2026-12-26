'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import AdminGuard from '@/components/AdminGuard';
import CommitteeCard from '@/components/CommitteeCard';
import CreateCommitteeModal from '@/components/CreateCommitteeModal';
import PaymentModal from '@/components/PaymentModal';
import AuctionModal from '@/components/AuctionModal';
import { useLanguage } from '@/context/LanguageContext';
import { useRosca } from '@/context/RoscaContext';
import { useAuth } from '@/context/AuthContext';
import {
  Coins,
  Layers,
  CheckCircle2,
  Trophy,
  PlusCircle,
  Clock,
  ArrowUpRight,
  TrendingUp,
  ShieldCheck,
  XCircle,
  UserCheck
} from 'lucide-react';

export default function AdminDashboardPage() {
  const { t } = useLanguage();
  const { committees, payments, approvePayment, rejectPayment } = useRosca();
  const { user } = useAuth();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [selectedPayCommittee, setSelectedPayCommittee] = useState(null);
  const [selectedDrawCommittee, setSelectedDrawCommittee] = useState(null);

  // Compute Stats
  const activeCount = committees.filter((c) => c.status === 'ACTIVE' || c.status === 'RECRUITING').length;
  const totalVolume = committees.reduce((sum, c) => sum + c.totalPool, 0);
  const pendingPayments = payments.filter((p) => p.status === 'PENDING');
  const approvedPayments = payments.filter((p) => p.status === 'APPROVED');
  const collectedTotal = approvedPayments.reduce((sum, p) => sum + p.amount, 0);

  return (
    <AdminGuard>
      <div className="min-h-screen bg-brown-950 flex flex-col">
      <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-8">
          
          {/* Header Banner */}
          <div className="mocha-glass rounded-3xl p-6 sm:p-8 border border-brown-700/80 relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/80 text-amber-300 border border-amber-800/60 text-xs font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>{t('adminDashboard')}</span>
              </div>
              <h1 className="text-3xl font-extrabold text-brown-100">{t('welcome')}, {user?.name || 'Admin'}</h1>
              <p className="text-xs text-brown-400">
                Manage committees, verify payment receipts, and execute monthly lucky draws or bidding auctions.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setCreateModalOpen(true)}
                className="px-5 py-3 rounded-2xl bg-gradient-to-r from-brown-600 via-brown-500 to-brown-400 text-brown-950 font-extrabold text-xs sm:text-sm hover:brightness-110 shadow-brown-glow flex items-center gap-2 transition-all"
              >
                <PlusCircle className="w-4 h-4" />
                <span>{t('createNewCommittee')}</span>
              </button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="mocha-glass p-5 rounded-2xl border border-brown-800 flex items-center gap-4">
              <div className="p-3.5 rounded-xl bg-brown-900 border border-brown-700 text-brown-300">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-brown-400 font-medium">{t('totalActiveCommittees')}</p>
                <p className="text-2xl font-extrabold text-brown-100 mt-0.5">{activeCount}</p>
              </div>
            </div>

            <div className="mocha-glass p-5 rounded-2xl border border-brown-800 flex items-center gap-4">
              <div className="p-3.5 rounded-xl bg-brown-900 border border-brown-700 text-brown-300">
                <Coins className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-brown-400 font-medium">{t('totalPoolVolume')}</p>
                <p className="text-2xl font-extrabold text-brown-200 mt-0.5">PKR {(totalVolume / 1000000).toFixed(1)}M</p>
              </div>
            </div>

            <div className="mocha-glass p-5 rounded-2xl border border-brown-800 flex items-center gap-4">
              <div className="p-3.5 rounded-xl bg-amber-950 text-amber-300 border border-amber-800">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-brown-400 font-medium">{t('pendingPaymentsCount')}</p>
                <p className="text-2xl font-extrabold text-amber-300 mt-0.5">{pendingPayments.length}</p>
              </div>
            </div>

            <div className="mocha-glass p-5 rounded-2xl border border-brown-800 flex items-center gap-4">
              <div className="p-3.5 rounded-xl bg-emerald-950 text-emerald-300 border border-emerald-800">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-brown-400 font-medium">Collections Verified</p>
                <p className="text-2xl font-extrabold text-emerald-300 mt-0.5">PKR {collectedTotal.toLocaleString()}</p>
              </div>
            </div>
          </div>

          {/* Pending Approvals Queue */}
          <div className="mocha-glass p-6 rounded-3xl border border-brown-800 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-brown-100">{t('navPayments')} Queue ({pendingPayments.length})</h2>
                <p className="text-xs text-brown-400">Review member receipt uploads for monthly installment approval</p>
              </div>
            </div>

            {pendingPayments.length === 0 ? (
              <div className="p-6 text-center text-xs text-brown-400 rounded-2xl bg-brown-950/60 border border-brown-800">
                No pending payments awaiting verification right now.
              </div>
            ) : (
              <div className="space-y-3">
                {pendingPayments.map((payment) => (
                  <div
                    key={payment.id}
                    className="p-4 rounded-2xl bg-brown-950/90 border border-brown-800/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-brown-900 border border-brown-700 flex items-center justify-center font-bold text-brown-300 text-xs">
                        M{payment.month}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-brown-100">{payment.memberName}</p>
                        <p className="text-xs text-brown-400">{payment.committeeName} • {payment.method}</p>
                        <p className="text-[10px] text-brown-500">Ref #: {payment.refNo}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                      <div className="text-right">
                        <span className="text-xs text-brown-400 block">{t('amount')}</span>
                        <span className="text-base font-extrabold text-brown-200">PKR {payment.amount.toLocaleString()}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => approvePayment(payment.id)}
                          className="px-3 py-1.5 rounded-xl bg-emerald-950 text-emerald-300 hover:bg-emerald-900 border border-emerald-700 text-xs font-bold transition-all flex items-center gap-1"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{t('approvePayment')}</span>
                        </button>

                        <button
                          onClick={() => rejectPayment(payment.id)}
                          className="px-3 py-1.5 rounded-xl bg-red-950 text-red-300 hover:bg-red-900 border border-red-800 text-xs font-bold transition-all flex items-center gap-1"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>{t('rejectPayment')}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Active Committees Grid */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-brown-100">{t('navCommittees')}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {committees.map((c) => (
                <CommitteeCard
                  key={c.id}
                  committee={c}
                  onOpenPay={(com) => setSelectedPayCommittee(com)}
                  onOpenDraw={(com) => setSelectedDrawCommittee(com)}
                />
              ))}
            </div>
          </div>

        </main>
      </div>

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
    </AdminGuard>
  );
}
