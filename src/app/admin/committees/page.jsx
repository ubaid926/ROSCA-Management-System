'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import AdminGuard from '@/components/AdminGuard';
import CommitteeCard from '@/components/CommitteeCard';
import CreateCommitteeModal from '@/components/CreateCommitteeModal';
import AuctionModal from '@/components/AuctionModal';
import PaymentModal from '@/components/PaymentModal';
import { useLanguage } from '@/context/LanguageContext';
import { useRosca } from '@/context/RoscaContext';
import { PlusCircle, Layers } from 'lucide-react';

export default function AdminCommitteesPage() {
  const { t } = useLanguage();
  const { committees } = useRosca();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [selectedPayCommittee, setSelectedPayCommittee] = useState(null);
  const [selectedDrawCommittee, setSelectedDrawCommittee] = useState(null);

  return (
    <AdminGuard>
      <div className="min-h-screen bg-brown-950 flex flex-col">
      <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-8">
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-brown-100">{t('navCommittees')}</h1>
              <p className="text-xs text-brown-400">Manage all registered Rotating Savings & Credit Associations</p>
            </div>

            <button
              onClick={() => setCreateModalOpen(true)}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-brown-600 via-brown-500 to-brown-400 text-brown-950 font-extrabold text-xs sm:text-sm hover:brightness-110 shadow-brown-glow flex items-center gap-2 transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{t('createNewCommittee')}</span>
            </button>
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

        </main>
      </div>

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
