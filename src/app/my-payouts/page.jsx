'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import AuctionModal from '@/components/AuctionModal';
import { useLanguage } from '@/context/LanguageContext';
import { useRosca } from '@/context/RoscaContext';
import { useAuth } from '@/context/AuthContext';
import { Trophy, Sparkles, Coins } from 'lucide-react';

export default function UserPayoutsPage() {
  const { t, lang } = useLanguage();
  const { committees } = useRosca();
  const { user } = useAuth();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedDrawCommittee, setSelectedDrawCommittee] = useState(null);

  const isUrdu = lang === 'ur';

  // Find committees user belongs to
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
            <h1 className="text-2xl sm:text-3xl font-extrabold text-brown-100">{t('navMyPayouts')}</h1>
            <p className="text-xs text-brown-400">View payout schedules, past lucky draw winners, and submit early discount bids</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {joinedCommittees.map((c) => {
              const name = isUrdu ? (c.nameUr || c.name) : c.name;
              return (
                <div key={c.id} className="mocha-glass rounded-3xl p-6 border border-brown-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-brown-400">
                        {c.drawType === 'lottery' ? t('lotteryDraw') : t('biddingAuction')}
                      </span>
                      <h3 className="text-lg font-bold text-brown-100">{name}</h3>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-brown-900 text-brown-300 border border-brown-700">
                      Month {c.currentMonth} / {c.totalMonths}
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-brown-950/80 border border-brown-800 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-brown-400 block">{t('totalPoolAmount')}</span>
                      <span className="text-base font-extrabold text-brown-200">PKR {c.totalPool.toLocaleString()}</span>
                    </div>

                    <button
                      onClick={() => setSelectedDrawCommittee(c)}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-brown-600 via-brown-500 to-brown-400 text-brown-950 font-extrabold text-xs hover:brightness-110 shadow-brown-glow flex items-center gap-1.5 transition-all"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{c.drawType === 'bidding' ? t('submitBidNow') : t('drawModalTitle')}</span>
                    </button>
                  </div>

                  {/* Draw History */}
                  <div>
                    <h4 className="text-xs font-bold text-brown-400 uppercase tracking-wider mb-2">Winners Timeline</h4>
                    {c.payoutHistory.length === 0 ? (
                      <p className="text-xs text-brown-500 italic">No draws completed yet.</p>
                    ) : (
                      <div className="space-y-1.5">
                        {c.payoutHistory.map((p, idx) => (
                          <div key={idx} className="p-2.5 rounded-xl bg-brown-900/60 border border-brown-800/50 flex items-center justify-between text-xs">
                            <div>
                              <span className="font-bold text-brown-200">{p.recipient}</span>
                              <span className="text-[10px] text-brown-400 block">Month {p.month} • {p.method}</span>
                            </div>
                            <span className="font-extrabold text-emerald-400">PKR {p.amount.toLocaleString()}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </main>
      </div>

      <AuctionModal
        committee={selectedDrawCommittee}
        isOpen={!!selectedDrawCommittee}
        onClose={() => setSelectedDrawCommittee(null)}
      />
    </div>
  );
}
