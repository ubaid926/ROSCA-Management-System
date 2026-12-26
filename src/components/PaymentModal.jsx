'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { useRosca } from '@/context/RoscaContext';
import { X, CreditCard, Upload, CheckCircle } from 'lucide-react';

export default function PaymentModal({ committee, isOpen, onClose }) {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { submitPayment } = useRosca();

  const [formData, setFormData] = useState({
    method: 'Bank Transfer (Meezan)',
    refNo: 'TXN-' + Math.floor(100000 + Math.random() * 900000),
    receiptUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=400'
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen || !committee) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    submitPayment({
      committeeId: committee.id,
      committeeName: committee.name,
      memberId: user.id,
      memberName: user.name,
      amount: committee.monthlyInstallment,
      month: committee.currentMonth,
      method: formData.method,
      refNo: formData.refNo,
      receiptUrl: formData.receiptUrl
    });
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brown-950/80 backdrop-blur-md animate-in fade-in">
      <div className="mocha-glass rounded-3xl border border-brown-700/80 max-w-md w-full p-6 sm:p-8 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl bg-brown-900 text-brown-400 hover:text-brown-100 hover:bg-brown-800 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-700 flex items-center justify-center mx-auto mb-4 animate-bounce">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-brown-100">{t('pending')}</h3>
            <p className="text-xs text-brown-400 mt-2">{t('submitPayment')}</p>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-2xl bg-brown-800 border border-brown-600 text-brown-300">
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-brown-100">{t('payDueNow')}</h2>
                <p className="text-xs text-brown-400">{committee.name}</p>
              </div>
            </div>

            <div className="mb-6 p-4 rounded-2xl bg-brown-950/80 border border-brown-800">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-brown-400">{t('month')}</span>
                <span className="font-bold text-brown-200">Month {committee.currentMonth} of {committee.totalMonths}</span>
              </div>
              <div className="flex items-center justify-between text-base font-extrabold text-brown-100">
                <span>{t('amount')}</span>
                <span className="text-brown-300">PKR {committee.monthlyInstallment.toLocaleString()}</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-brown-300 mb-1">
                  {t('bankTransfer')}
                </label>
                <select
                  value={formData.method}
                  onChange={(e) => setFormData({ ...formData, method: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-brown-950/80 border border-brown-800 text-brown-100 text-sm focus:outline-none focus:border-brown-400"
                >
                  <option value="Bank Transfer (Meezan)">Meezan Bank Transfer</option>
                  <option value="EasyPaisa">EasyPaisa</option>
                  <option value="JazzCash">JazzCash</option>
                  <option value="HBL Transfer">HBL Transfer</option>
                  <option value="Cash Deposit">Cash Deposit</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-brown-300 mb-1">
                  {t('txId')}
                </label>
                <input
                  type="text"
                  required
                  value={formData.refNo}
                  onChange={(e) => setFormData({ ...formData, refNo: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-brown-950/80 border border-brown-800 text-brown-100 text-sm focus:outline-none focus:border-brown-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-brown-300 mb-1">
                  {t('paymentProof')}
                </label>
                <div className="border-2 border-dashed border-brown-700/80 rounded-2xl p-4 text-center bg-brown-950/40 hover:bg-brown-900/40 transition-colors cursor-pointer">
                  <Upload className="w-6 h-6 text-brown-400 mx-auto mb-1" />
                  <span className="text-xs text-brown-300 block font-semibold">{t('uploadProof')}</span>
                  <span className="text-[10px] text-brown-500">JPG, PNG, PDF up to 5MB</span>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-1/2 py-3 rounded-xl bg-brown-900 text-brown-300 font-bold text-xs hover:bg-brown-800 transition-all"
                >
                  {t('cancel')}
                </button>

                <button
                  type="submit"
                  className="w-1/2 py-3 rounded-xl bg-gradient-to-r from-brown-600 via-brown-500 to-brown-400 text-brown-950 font-bold text-xs hover:brightness-110 shadow-brown-glow transition-all"
                >
                  {t('submitPayment')}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
