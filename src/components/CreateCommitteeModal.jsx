'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useRosca } from '@/context/RoscaContext';
import { X, Sparkles, PlusCircle } from 'lucide-react';

export default function CreateCommitteeModal({ isOpen, onClose }) {
  const { t } = useLanguage();
  const { createCommittee } = useRosca();

  const [formData, setFormData] = useState({
    name: '',
    nameUr: '',
    totalPool: '500000',
    monthlyInstallment: '50000',
    totalMonths: '10',
    drawType: 'lottery'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    createCommittee(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brown-950/80 backdrop-blur-md animate-in fade-in">
      <div className="mocha-glass rounded-3xl border border-brown-700/80 max-w-lg w-full p-6 sm:p-8 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl bg-brown-900 text-brown-400 hover:text-brown-100 hover:bg-brown-800 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-2xl bg-brown-800 border border-brown-600 text-brown-300">
            <PlusCircle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-brown-100">{t('createCommitteeTitle')}</h2>
            <p className="text-xs text-brown-400">Launch a new Rotating Savings & Credit Association</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-brown-300 mb-1">
              {t('committeeName')} (English)
            </label>
            <input
              type="text"
              required
              placeholder={t('enterName')}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-brown-950/80 border border-brown-800 text-brown-100 placeholder-brown-600 focus:outline-none focus:border-brown-400 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-brown-300 mb-1">
              {t('committeeName')} (Urdu / اردو نام)
            </label>
            <input
              type="text"
              placeholder="مثلاً: گولڈ سیونگ کمیٹی ۲۰۲۶"
              value={formData.nameUr}
              onChange={(e) => setFormData({ ...formData, nameUr: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-brown-950/80 border border-brown-800 text-brown-100 placeholder-brown-600 focus:outline-none focus:border-brown-400 text-sm font-urdu"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-brown-300 mb-1">
                {t('totalPoolAmount')} (PKR)
              </label>
              <input
                type="number"
                required
                value={formData.totalPool}
                onChange={(e) => setFormData({ ...formData, totalPool: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-brown-950/80 border border-brown-800 text-brown-100 text-sm focus:outline-none focus:border-brown-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-brown-300 mb-1">
                {t('monthlyInstallment')} (PKR)
              </label>
              <input
                type="number"
                required
                value={formData.monthlyInstallment}
                onChange={(e) => setFormData({ ...formData, monthlyInstallment: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-brown-950/80 border border-brown-800 text-brown-100 text-sm focus:outline-none focus:border-brown-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-brown-300 mb-1">
                {t('totalMonths')}
              </label>
              <input
                type="number"
                required
                value={formData.totalMonths}
                onChange={(e) => setFormData({ ...formData, totalMonths: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-brown-950/80 border border-brown-800 text-brown-100 text-sm focus:outline-none focus:border-brown-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-brown-300 mb-1">
                {t('drawType')}
              </label>
              <select
                value={formData.drawType}
                onChange={(e) => setFormData({ ...formData, drawType: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-brown-950/80 border border-brown-800 text-brown-100 text-sm focus:outline-none focus:border-brown-400"
              >
                <option value="lottery">{t('lotteryDraw')}</option>
                <option value="bidding">{t('biddingAuction')}</option>
              </select>
            </div>
          </div>

          <div className="pt-4 flex items-center gap-3">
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
              {t('submitCreate')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
