'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import CommitteeCard from '@/components/CommitteeCard';
import PaymentModal from '@/components/PaymentModal';
import AuctionModal from '@/components/AuctionModal';
import { useLanguage } from '@/context/LanguageContext';
import { useRosca } from '@/context/RoscaContext';
import { useAuth } from '@/context/AuthContext';
import {
  Coins,
  CreditCard,
  History,
  Layers,
  Sparkles,
  UserCheck,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export default function UserDashboardPage() {
  const { t } = useLanguage();
  const { committees, payments } = useRosca();
  const { user } = useAuth();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedPayCommittee, setSelectedPayCommittee] = useState(null);
  const [selectedDrawCommittee, setSelectedDrawCommittee] = useState(null);

  // Filter user joined committees
  const joinedCommittees = committees.filter((c) =>
    c.members.some((m) => m.id === user?.id)
  );

  const myPayments = payments.filter((p) => p.memberId === user?.id);
  const totalPaid = myPayments
    .filter((p) => p.status === 'APPROVED')
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="min-h-screen bg-brown-950 flex flex-col">
      <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-8">
          
          {/* Welcome Banner */}
          <div className="mocha-glass rounded-3xl p-6 sm:p-8 border border-brown-700/80 relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800 text-xs font-bold">
                <UserCheck className="w-4 h-4" />
                <span>{t('userPortal')}</span>
              </div>
              <h1 className="text-3xl font-extrabold text-brown-100">{t('welcome')}, {user?.name || 'Member'}</h1>
              <p className="text-xs text-brown-400">
                Track your ROSCA committee investments, submit monthly dues, and bid for early payouts.
              </p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="mocha-glass p-5 rounded-2xl border border-brown-800 flex items-center gap-4">
              <div className="p-3.5 rounded-xl bg-brown-900 border border-brown-700 text-brown-300">
                <Coins className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-brown-400 font-medium">{t('myTotalInvested')}</p>
                <p className="text-2xl font-extrabold text-brown-100 mt-0.5">PKR {totalPaid.toLocaleString()}</p>
              </div>
            </div>

            <div className="mocha-glass p-5 rounded-2xl border border-brown-800 flex items-center gap-4">
              <div className="p-3.5 rounded-xl bg-brown-900 border border-brown-700 text-brown-300">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-brown-400 font-medium">{t('myJoinedCommittees')}</p>
                <p className="text-2xl font-extrabold text-brown-200 mt-0.5">{joinedCommittees.length}</p>
              </div>
            </div>

            <div className="mocha-glass p-5 rounded-2xl border border-brown-800 flex items-center gap-4">
              <div className="p-3.5 rounded-xl bg-emerald-950 text-emerald-300 border border-emerald-800">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-brown-400 font-medium">Approved Submissions</p>
                <p className="text-2xl font-extrabold text-emerald-300 mt-0.5">
                  {myPayments.filter((p) => p.status === 'APPROVED').length}
                </p>
              </div>
            </div>
          </div>

          {/* Joined Committees */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-brown-100">{t('navMyCommittees')}</h2>
            </div>

            {joinedCommittees.length === 0 ? (
              <div className="mocha-glass p-8 rounded-3xl border border-brown-800 text-center">
                <p className="text-sm text-brown-300 font-semibold">You have not joined any savings committee circle yet.</p>
                <p className="text-xs text-brown-400 mt-1">Browse available circles below and click "Join Committee Circle".</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {joinedCommittees.map((c) => (
                  <CommitteeCard
                    key={c.id}
                    committee={c}
                    onOpenPay={(com) => setSelectedPayCommittee(com)}
                    onOpenDraw={(com) => setSelectedDrawCommittee(com)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* All Available Committees */}
          <div>
            <h2 className="text-xl font-bold text-brown-100 mb-4">{t('exploreCommittees')}</h2>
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
