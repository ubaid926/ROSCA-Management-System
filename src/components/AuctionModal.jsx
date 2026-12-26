'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { useRosca } from '@/context/RoscaContext';
import { X, Sparkles, Trophy, Coins, UserCheck, AlertCircle, ArrowDown } from 'lucide-react';

export default function AuctionModal({ committee, isOpen, onClose }) {
  const { t } = useLanguage();
  const { user, isAdmin } = useAuth();
  const { submitBid, executeDraw } = useRosca();

  const [discountBid, setDiscountBid] = useState('50000');
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedWinner, setSelectedWinner] = useState(null);

  if (!isOpen || !committee) return null;

  const isBidding = committee.drawType === 'bidding';
  const bids = committee.currentBids || [];

  // Filter out members who already received payouts
  const paidRecipients = (committee.payoutHistory || []).map((p) => p.recipient);
  const eligibleMembers = committee.members.filter((m) => !paidRecipients.includes(m.name));

  const handlePlaceBid = (e) => {
    e.preventDefault();
    submitBid(committee.id, user, discountBid);
    setDiscountBid('');
  };

  const handleRunLuckyDraw = () => {
    if (eligibleMembers.length === 0) return;
    setIsSpinning(true);
    let counter = 0;
    const interval = setInterval(() => {
      const randomCandidate = eligibleMembers[Math.floor(Math.random() * eligibleMembers.length)];
      setSelectedWinner(randomCandidate);
      counter++;
      if (counter > 15) {
        clearInterval(interval);
        setIsSpinning(false);
        // Execute draw automatically
        const finalWinner = randomCandidate;
        executeDraw(committee.id, finalWinner, committee.totalPool, 'Lucky Draw');
      }
    }, 150);
  };

  const handleApproveBidWinner = (bid) => {
    const winnerMember = committee.members.find((m) => m.id === bid.memberId) || { name: bid.memberName };
    executeDraw(committee.id, winnerMember, bid.netPayout, `Bidding Auction (Discount: PKR ${bid.discountAmount.toLocaleString()})`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brown-950/80 backdrop-blur-md animate-in fade-in">
      <div className="mocha-glass rounded-3xl border border-brown-700/80 max-w-xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl bg-brown-900 text-brown-400 hover:text-brown-100 hover:bg-brown-800 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-2xl bg-brown-800 border border-brown-600 text-brown-300">
            <Trophy className="w-6 h-6 text-brown-300" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-brown-100">{t('drawModalTitle')}</h2>
            <p className="text-xs text-brown-400">
              {committee.name} • {t('monthNum', { num: committee.currentMonth })}
            </p>
          </div>
        </div>

        {/* Lucky Draw Engine */}
        {!isBidding ? (
          <div className="space-y-6 text-center py-4">
            <div className="p-8 rounded-3xl bg-brown-950/90 border border-brown-800 relative overflow-hidden">
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-brown-700 via-brown-500 to-brown-300 p-0.5 mx-auto shadow-brown-glow mb-4">
                <div className="w-full h-full bg-brown-900 rounded-full flex items-center justify-center">
                  <Sparkles className={`w-10 h-10 text-brown-300 ${isSpinning ? 'animate-spin' : ''}`} />
                </div>
              </div>

              {selectedWinner ? (
                <div>
                  <span className="text-xs text-brown-400 font-semibold uppercase">{t('winningMember')}</span>
                  <h3 className="text-2xl font-extrabold text-brown-100 mt-1">{selectedWinner.name}</h3>
                  <p className="text-sm font-bold text-brown-300 mt-1">
                    {t('payoutAmount')}: PKR {committee.totalPool.toLocaleString()}
                  </p>
                </div>
              ) : (
                <div>
                  <h3 className="text-lg font-bold text-brown-200">{t('selectWinner')}</h3>
                  <p className="text-xs text-brown-400 mt-1">
                    {eligibleMembers.length} Eligible Members Remaining
                  </p>
                </div>
              )}
            </div>

            {isAdmin && (
              <button
                disabled={isSpinning || eligibleMembers.length === 0}
                onClick={handleRunLuckyDraw}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-brown-600 via-brown-500 to-brown-400 text-brown-950 font-extrabold text-sm sm:text-base hover:brightness-110 shadow-brown-glow transition-all disabled:opacity-50"
              >
                {isSpinning ? 'Spinning Draw Wheel...' : t('runDrawBtn')}
              </button>
            )}
          </div>
        ) : (
          /* Bidding Auction Engine */
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-800/60 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <p className="text-xs text-amber-200">{t('auctionNotice')}</p>
            </div>

            {/* Member Bid Submission Form */}
            <form onSubmit={handlePlaceBid} className="p-4 rounded-2xl bg-brown-950/80 border border-brown-800">
              <label className="block text-xs font-semibold text-brown-300 mb-1">
                {t('placeBid')} (PKR Discount)
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  required
                  placeholder="e.g. 50000"
                  value={discountBid}
                  onChange={(e) => setDiscountBid(e.target.value)}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-brown-900 border border-brown-700 text-brown-100 text-sm focus:outline-none focus:border-brown-400"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-brown-700 hover:bg-brown-600 text-brown-100 text-xs font-bold transition-all"
                >
                  Submit Bid
                </button>
              </div>
            </form>

            {/* Active Bids List */}
            <div>
              <h4 className="text-xs font-bold text-brown-300 uppercase tracking-wider mb-3">
                Current Member Bids ({bids.length})
              </h4>

              {bids.length === 0 ? (
                <div className="p-6 text-center text-xs text-brown-400 rounded-xl bg-brown-900/40 border border-brown-800">
                  No bids submitted yet for Month {committee.currentMonth}.
                </div>
              ) : (
                <div className="space-y-2">
                  {bids.map((bid) => (
                    <div
                      key={bid.id}
                      className="p-3.5 rounded-xl bg-brown-950/90 border border-brown-800 flex items-center justify-between"
                    >
                      <div>
                        <p className="text-sm font-bold text-brown-100">{bid.memberName}</p>
                        <p className="text-xs text-brown-400">
                          Discount: <span className="text-brown-300 font-bold">PKR {bid.discountAmount.toLocaleString()}</span>
                        </p>
                      </div>

                      <div className="text-right flex items-center gap-3">
                        <div>
                          <p className="text-xs text-brown-400 uppercase">Net Payout</p>
                          <p className="text-sm font-extrabold text-emerald-400">
                            PKR {bid.netPayout.toLocaleString()}
                          </p>
                        </div>

                        {isAdmin && (
                          <button
                            onClick={() => handleApproveBidWinner(bid)}
                            className="px-3 py-1.5 rounded-lg bg-emerald-950 text-emerald-300 hover:bg-emerald-900 border border-emerald-700 text-xs font-bold transition-all"
                          >
                            Accept & Pay
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
