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

export default function MyCommitteesPage() {
  const { t } = useLanguage();
  const { committees } = useRosca();
  const { user } = useAuth();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedPayCommittee, setSelectedPayCommittee] = useState(null);
  const [selectedDrawCommittee, setSelectedDrawCommittee] = useState(null);

  const joinedCommittees = committees.filter((c) =>
    c.members.some((m) => m.id === user?.id)
  );

  return (
    <div className="min-h-screen bg-brown-950 flex flex-col">
      <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-brown-100">{t('navMyCommittees')}</h1>
            <p className="text-xs text-brown-400">Committees you have enrolled in as an active member</p>
          </div>

          {joinedCommittees.length === 0 ? (
            <div className="mocha-glass p-12 rounded-3xl border border-brown-800 text-center">
              <p className="text-sm font-semibold text-brown-200">You are currently not enrolled in any committee circle.</p>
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
