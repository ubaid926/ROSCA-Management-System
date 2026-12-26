'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import AdminGuard from '@/components/AdminGuard';
import { useLanguage } from '@/context/LanguageContext';
import { useRosca } from '@/context/RoscaContext';
import { CheckCircle2, XCircle, Clock, CreditCard, Search } from 'lucide-react';

export default function AdminPaymentsPage() {
  const { t } = useLanguage();
  const { payments, approvePayment, rejectPayment } = useRosca();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');

  const filteredPayments = payments.filter((p) => {
    const matchesSearch =
      p.memberName.toLowerCase().includes(search.toLowerCase()) ||
      p.committeeName.toLowerCase().includes(search.toLowerCase()) ||
      p.refNo.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filterStatus === 'ALL' || p.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <AdminGuard>
      <div className="min-h-screen bg-brown-950 flex flex-col">
      <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-6">
          
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-brown-100">{t('navPayments')}</h1>
            <p className="text-xs text-brown-400">Verify and approve monthly installment receipt submissions</p>
          </div>

          {/* Filters */}
          <div className="mocha-glass p-4 rounded-2xl border border-brown-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-brown-500 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search member, committee or ref #..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-brown-950/80 border border-brown-800 text-brown-100 text-xs focus:outline-none focus:border-brown-400"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              {['ALL', 'PENDING', 'APPROVED', 'REJECTED'].map((st) => (
                <button
                  key={st}
                  onClick={() => setFilterStatus(st)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    filterStatus === st
                      ? 'bg-brown-700 text-brown-100 border border-brown-500'
                      : 'bg-brown-900 text-brown-400 border border-brown-800 hover:text-brown-200'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Table / List */}
          <div className="mocha-glass rounded-3xl border border-brown-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-brown-200">
                <thead className="bg-brown-900/90 text-brown-400 uppercase text-[10px] font-bold border-b border-brown-800">
                  <tr>
                    <th className="p-4">{t('nameLabel')}</th>
                    <th className="p-4">{t('committeeName')}</th>
                    <th className="p-4">{t('month')}</th>
                    <th className="p-4">{t('amount')}</th>
                    <th className="p-4">{t('txId')}</th>
                    <th className="p-4">{t('status')}</th>
                    <th className="p-4 text-right">{t('actions')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brown-900">
                  {filteredPayments.map((p) => (
                    <tr key={p.id} className="hover:bg-brown-900/40 transition-colors">
                      <td className="p-4 font-bold text-brown-100">{p.memberName}</td>
                      <td className="p-4 text-brown-300">{p.committeeName}</td>
                      <td className="p-4 font-semibold">Month {p.month}</td>
                      <td className="p-4 font-extrabold text-brown-100">PKR {p.amount.toLocaleString()}</td>
                      <td className="p-4 text-brown-400 font-mono text-[11px]">{p.refNo}</td>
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
                      <td className="p-4 text-right">
                        {p.status === 'PENDING' ? (
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => approvePayment(p.id)}
                              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-emerald-300 border border-emerald-800 hover:bg-emerald-900 font-bold"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => rejectPayment(p.id)}
                              className="px-2.5 py-1 rounded-lg bg-red-950 text-red-300 border border-red-800 hover:bg-red-900 font-bold"
                            >
                              Reject
                            </button>
                          </div>
                        ) : (
                          <span className="text-brown-500 font-semibold">{t('completed')}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </main>
      </div>
    </div>
    </AdminGuard>
  );
}
