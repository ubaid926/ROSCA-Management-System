'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

const RoscaContext = createContext();

const initialCommittees = [
  {
    id: 'com_1',
    name: 'Gold Savings Circle 2026',
    nameUr: 'گولڈ سیونگ کمیٹی ۲۰۲۶',
    totalPool: 500000,
    monthlyInstallment: 50000,
    totalMonths: 10,
    currentMonth: 3,
    drawType: 'lottery', // 'lottery' or 'bidding'
    status: 'ACTIVE',
    startDate: '2026-01-01',
    creator: 'Super Admin',
    members: [
      { id: 'usr_admin', name: 'Super Admin', phone: '+92 300 1234567', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200' },
      { id: 'usr_member1', name: 'Tariq Hussain', phone: '+92 321 9876543', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200' },
      { id: 'usr_member2', name: 'Zeeshan Ali', phone: '+92 333 4567890', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200' },
      { id: 'usr_member3', name: 'Fatima Zahra', phone: '+92 345 6789012', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200' },
      { id: 'usr_member4', name: 'Usman Ghani', phone: '+92 312 3456789', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=200' }
    ],
    payoutHistory: [
      { month: 1, recipient: 'Zeeshan Ali', amount: 500000, date: '2026-01-05', method: 'Lucky Draw' },
      { month: 2, recipient: 'Fatima Zahra', amount: 500000, date: '2026-02-05', method: 'Lucky Draw' }
    ]
  },
  {
    id: 'com_2',
    name: 'Business Growth Bisi Pool',
    nameUr: 'بزنس گروتھ بی سی کمیٹی',
    totalPool: 1200000,
    monthlyInstallment: 100000,
    totalMonths: 12,
    currentMonth: 2,
    drawType: 'bidding',
    status: 'ACTIVE',
    startDate: '2026-02-01',
    creator: 'Super Admin',
    members: [
      { id: 'usr_member1', name: 'Tariq Hussain', phone: '+92 321 9876543', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200' },
      { id: 'usr_admin', name: 'Super Admin', phone: '+92 300 1234567', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200' },
      { id: 'usr_member5', name: 'Bilal Khan', phone: '+92 315 9988776', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200' }
    ],
    payoutHistory: [
      { month: 1, recipient: 'Bilal Khan', amount: 112000, discountBid: 80000, date: '2026-02-05', method: 'Bidding Auction' }
    ],
    currentBids: [
      { id: 'bid_1', memberId: 'usr_member1', memberName: 'Tariq Hussain', discountAmount: 65000, netPayout: 1135000, date: '2026-03-02' }
    ]
  },
  {
    id: 'com_3',
    name: 'Family Savings Circle',
    nameUr: 'فیملی سیونگ کمیٹی',
    totalPool: 240000,
    monthlyInstallment: 20000,
    totalMonths: 12,
    currentMonth: 1,
    drawType: 'lottery',
    status: 'RECRUITING',
    startDate: '2026-04-01',
    creator: 'Super Admin',
    members: [
      { id: 'usr_member1', name: 'Tariq Hussain', phone: '+92 321 9876543', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200' }
    ],
    payoutHistory: []
  }
];

const initialPayments = [
  {
    id: 'pay_101',
    committeeId: 'com_1',
    committeeName: 'Gold Savings Circle 2026',
    memberId: 'usr_member1',
    memberName: 'Tariq Hussain',
    amount: 50000,
    month: 3,
    method: 'Bank Transfer (Meezan)',
    refNo: 'PK99MEEZ00998811',
    receiptUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=400',
    status: 'PENDING',
    date: '2026-03-04'
  },
  {
    id: 'pay_102',
    committeeId: 'com_2',
    committeeName: 'Business Growth Bisi Pool',
    memberId: 'usr_member1',
    memberName: 'Tariq Hussain',
    amount: 100000,
    month: 2,
    method: 'EasyPaisa',
    refNo: 'EP992288334',
    receiptUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=400',
    status: 'APPROVED',
    date: '2026-02-03'
  }
];

export const RoscaProvider = ({ children }) => {
  const [committees, setCommittees] = useState(initialCommittees);
  const [payments, setPayments] = useState(initialPayments);

  useEffect(() => {
    const savedComs = localStorage.getItem('rosca_committees');
    const savedPays = localStorage.getItem('rosca_payments');
    if (savedComs) setCommittees(JSON.parse(savedComs));
    if (savedPays) setPayments(JSON.parse(savedPays));
  }, []);

  const saveState = (newComs, newPays) => {
    if (newComs) {
      setCommittees(newComs);
      localStorage.setItem('rosca_committees', JSON.stringify(newComs));
    }
    if (newPays) {
      setPayments(newPays);
      localStorage.setItem('rosca_payments', JSON.stringify(newPays));
    }
  };

  const createCommittee = (data) => {
    const newCom = {
      id: `com_${Date.now()}`,
      name: data.name,
      nameUr: data.nameUr || data.name,
      totalPool: Number(data.totalPool),
      monthlyInstallment: Number(data.monthlyInstallment),
      totalMonths: Number(data.totalMonths),
      currentMonth: 1,
      drawType: data.drawType || 'lottery',
      status: 'RECRUITING',
      startDate: new Date().toISOString().split('T')[0],
      creator: 'Super Admin',
      members: [
        { id: 'usr_admin', name: 'Super Admin', phone: '+92 300 1234567', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200' }
      ],
      payoutHistory: [],
      currentBids: []
    };
    const updated = [newCom, ...committees];
    saveState(updated, null);
    return newCom;
  };

  const joinCommittee = (committeeId, user) => {
    const updated = committees.map((c) => {
      if (c.id === committeeId) {
        const exists = c.members.some((m) => m.id === user.id);
        if (exists) return c;
        const newMembers = [...c.members, { id: user.id, name: user.name, phone: user.phone || '+92 300 0000000', avatar: user.avatar }];
        return {
          ...c,
          members: newMembers,
          status: newMembers.length >= c.totalMonths ? 'ACTIVE' : c.status
        };
      }
      return c;
    });
    saveState(updated, null);
  };

  const submitPayment = (data) => {
    const newPayment = {
      id: `pay_${Date.now()}`,
      committeeId: data.committeeId,
      committeeName: data.committeeName,
      memberId: data.memberId,
      memberName: data.memberName,
      amount: Number(data.amount),
      month: Number(data.month),
      method: data.method,
      refNo: data.refNo,
      receiptUrl: data.receiptUrl || 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=400',
      status: 'PENDING',
      date: new Date().toISOString().split('T')[0]
    };
    const updatedPays = [newPayment, ...payments];
    saveState(null, updatedPays);
    return newPayment;
  };

  const approvePayment = (paymentId) => {
    const updatedPays = payments.map((p) => (p.id === paymentId ? { ...p, status: 'APPROVED' } : p));
    saveState(null, updatedPays);
  };

  const rejectPayment = (paymentId) => {
    const updatedPays = payments.map((p) => (p.id === paymentId ? { ...p, status: 'REJECTED' } : p));
    saveState(null, updatedPays);
  };

  const submitBid = (committeeId, user, discountAmount) => {
    const updatedComs = committees.map((c) => {
      if (c.id === committeeId) {
        const bids = c.currentBids || [];
        const netPayout = c.totalPool - Number(discountAmount);
        const newBid = {
          id: `bid_${Date.now()}`,
          memberId: user.id,
          memberName: user.name,
          discountAmount: Number(discountAmount),
          netPayout,
          date: new Date().toISOString().split('T')[0]
        };
        return { ...c, currentBids: [newBid, ...bids] };
      }
      return c;
    });
    saveState(updatedComs, null);
  };

  const executeDraw = (committeeId, winnerMember, payoutAmount, method = 'Lucky Draw') => {
    const updatedComs = committees.map((c) => {
      if (c.id === committeeId) {
        const nextMonth = c.currentMonth + 1;
        const newPayout = {
          month: c.currentMonth,
          recipient: winnerMember.name,
          amount: payoutAmount,
          date: new Date().toISOString().split('T')[0],
          method
        };
        return {
          ...c,
          currentMonth: nextMonth <= c.totalMonths ? nextMonth : c.totalMonths,
          status: nextMonth > c.totalMonths ? 'COMPLETED' : 'ACTIVE',
          payoutHistory: [...c.payoutHistory, newPayout],
          currentBids: []
        };
      }
      return c;
    });
    saveState(updatedComs, null);
  };

  return (
    <RoscaContext.Provider
      value={{
        committees,
        payments,
        createCommittee,
        joinCommittee,
        submitPayment,
        approvePayment,
        rejectPayment,
        submitBid,
        executeDraw
      }}
    >
      {children}
    </RoscaContext.Provider>
  );
};

export const useRosca = () => useContext(RoscaContext);
