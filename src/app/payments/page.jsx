'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import PaymentModal from '@/components/PaymentModal';
import { useLanguage } from '@/context/LanguageContext';
import { useRosca } from '@/context/RoscaContext';
import { useAuth } from '@/context/AuthContext';
import { CreditCard, CheckCircle2, Clock, Plus } from 'lucide-react';

export default function UserPaymentsPage() {
  const { t } = useLanguage();
  const { payments, committees } = useRosca();
  const { user } = useAuth();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedPayCommittee, setSelectedPayCommittee] = useState(null);

  const myPayments = payments.filter((p) => p.memberId === user?.id);
  const joinedCommittees = committees.filter((c) =>
    c.members.some((m) => m.id === user?.id)
  );

  return (
    <div className="min-h-screen bg-brown-950 flex flex-col">
      <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-brown-100">{t('navPayInstallment')}</h1>
              <p className="text-xs text-brown-400">View payment history and submit monthly installments</p>
            </div>

            {joinedCommittees.length > 0 && (
              <button
                onClick={() => setSelectedPayCommittee(joinedCommittees[0])}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-brown-600 via-brown-500 to-brown-400 text-brown-950 font-bold text-xs hover:brightness-110 shadow-brown-glow flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>{t('payDueNow')}</span>
              </button>
            )}
          </div>

          <div className="mocha-glass rounded-3xl border border-brown-800 overflow-hidden">
            <div className="p-4 border-b border-brown-800 bg-brown-900/60">
              <h3 className="text-sm font-bold text-brown-100">Payment Submission Records</h3>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-brown-200">
                <thead className="bg-brown-900/90 text-brown-400 uppercase text-[10px] font-bold border-b border-brown-800">
                  <tr>
                    <th className="p-4">{t('committeeName')}</th>
                    <th className="p-4">{t('month')}</th>
                    <th className="p-4">{t('amount')}</th>
                    <th className="p-4">{t('bankTransfer')}</th>
                    <th className="p-4">{t('txId')}</th>
                    <th className="p-4">{t('date')}</th>
                    <th className="p-4">{t('status')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brown-900">
                  {myPayments.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-brown-500 italic">
                        No payment records submitted yet.
                      </td>
                    </tr>
                  ) : (
                    myPayments.map((p) => (
                      <tr key={p.id} className="hover:bg-brown-900/40">
                        <td className="p-4 font-bold text-brown-100">{p.committeeName}</td>
                        <td className="p-4 text-brown-300">Month {p.month}</td>
                        <td className="p-4 font-extrabold text-brown-100">PKR {p.amount.toLocaleString()}</td>
                        <td className="p-4 text-brown-400">{p.method}</td>
                        <td className="p-4 text-brown-400 font-mono">{p.refNo}</td>
                        <td className="p-4 text-brown-400">{p.date}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                            p.status === 'APPROVED'
                              ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                              : p.status === 'PENDING'
                              ? 'bg-amber-950 text-amber-300 border border-amber-800'
                              : 'bg-red-950 text-red-300 border border-red-800'
                          }`}>
                            {p.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      <PaymentModal
        committee={selectedPayCommittee}
        isOpen={!!selectedPayCommittee}
        onClose={() => setSelectedPayCommittee(null)}
      />
    </div>
  );
}
