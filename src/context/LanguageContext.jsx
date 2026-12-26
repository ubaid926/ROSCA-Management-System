'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const translations = {
  en: {
    // General
    appName: "Kafala ROSCA",
    appSubTitle: "Rotating Savings & Credit Association System",
    welcome: "Welcome",
    dashboard: "Dashboard",
    adminDashboard: "Admin Dashboard",
    userPortal: "Member Portal",
    login: "Log In",
    signup: "Sign Up",
    logout: "Log Out",
    switchRole: "Switch Role Demo",
    language: "Language",
    english: "English",
    urdu: "اردو",
    activeRole: "Current Role",
    admin: "Admin",
    user: "Member",
    status: "Status",
    actions: "Actions",
    viewDetails: "View Details",
    close: "Close",
    cancel: "Cancel",
    confirm: "Confirm",
    save: "Save",
    pending: "Pending",
    approved: "Approved",
    rejected: "Rejected",
    completed: "Completed",
    amount: "Amount",
    date: "Date",
    month: "Month",
    monthNum: "Month {{num}}",
    
    // Landing Page
    heroTitle: "Smart & Transparent Committee Management System",
    heroDesc: "Join and manage Rotating Savings & Credit Associations (ROSCAs / Kametis) with modern security, instant bidding auctions, and clear financial transparency.",
    getStarted: "Get Started Now",
    exploreCommittees: "Explore Committees",
    howItWorks: "How It Works",
    step1Title: "1. Create / Join Circle",
    step1Desc: "Form or join a verified savings committee with set monthly dues and pool payouts.",
    step2Title: "2. Monthly Contributions",
    step2Desc: "Members deposit monthly installments securely via online receipt submission.",
    step3Title: "3. Auction or Draw",
    step3Desc: "Monthly pooled payout is disbursed via live bidding auction or automated lucky draw.",
    featuresTitle: "Key Features",
    feat1: "Dual Role Access (Admin & Normal User)",
    feat2: "Live Bidding & Lucky Draw Engine",
    feat3: "Instant Urdu & English Language Toggle",
    feat4: "Payment Receipts Verification",
    
    // Auth
    loginTitle: "Log In to Your Account",
    signupTitle: "Create New Member Account",
    emailLabel: "Email Address",
    passwordLabel: "Password",
    nameLabel: "Full Name",
    phoneLabel: "Phone Number",
    selectRole: "Select Initial Role",
    demoCredentials: "Click below to auto-fill demo accounts:",
    asAdmin: "Fill as Admin",
    asUser: "Fill as Member",
    dontHaveAccount: "Don't have an account?",
    alreadyHaveAccount: "Already have an account?",
    
    // Navigation / Sidebar
    navOverview: "Overview",
    navCommittees: "All Committees",
    navCreateCommittee: "Create Committee",
    navPayments: "Payment Verification",
    navDraws: "Payout Bids & Draws",
    navMembers: "Member Roster",
    navMyCommittees: "My Committees",
    navPayInstallment: "Pay Installment",
    navMyPayouts: "My Payouts & Bids",
    navTransactions: "Transaction History",

    // Admin Dashboard Stats
    totalActiveCommittees: "Active Committees",
    totalPoolVolume: "Total Pool Volume",
    pendingPaymentsCount: "Pending Payments",
    disbursedPayouts: "Disbursed Payouts",
    quickActions: "Quick Actions",
    createNewCommittee: "+ Launch New Committee",
    runMonthlyDraw: "⚡ Run Monthly Draw",
    verifyReceipts: "✓ Verify Payment Receipts",
    recentActivity: "Recent System Activity",
    
    // User Dashboard Stats
    myTotalInvested: "Total Dues Paid",
    myJoinedCommittees: "Joined Circles",
    nextPaymentDue: "Next Payment Due",
    claimablePayout: "Available Payout Bid",
    payDueNow: "Pay Monthly Due Now",
    submitBidNow: "Submit Early Payout Bid",

    // Committee Details
    committeeName: "Committee Name",
    totalPoolAmount: "Total Pool Value",
    monthlyInstallment: "Monthly Installment",
    totalMonths: "Duration (Months)",
    membersCount: "Members",
    drawType: "Payout Method",
    lotteryDraw: "Lucky Draw",
    biddingAuction: "Bidding Auction",
    startDate: "Start Date",
    creator: "Created By",
    joinCommittee: "Join Committee Circle",
    alreadyJoined: "Already Joined",
    membersJoined: "Members Joined",

    // Create Committee Modal
    createCommitteeTitle: "Launch New ROSCA Circle",
    enterName: "e.g., Gold Savings Circle 2026",
    enterPool: "Total Pool (e.g. 500,000 PKR)",
    enterInstallment: "Monthly Dues (e.g. 50,000 PKR)",
    enterDuration: "Total Months (e.g. 10)",
    submitCreate: "Create & Publish Circle",

    // Payments
    paymentProof: "Payment Receipt Proof",
    uploadProof: "Upload Receipt Screenshot",
    bankTransfer: "Bank Transfer / EasyPaisa / JazzCash",
    txId: "Transaction ID / Ref #",
    submitPayment: "Submit Payment for Approval",
    approvePayment: "Approve Payment",
    rejectPayment: "Reject Payment",

    // Draws & Bidding
    drawModalTitle: "Monthly Payout Distribution",
    selectWinner: "Pick Winner via Draw",
    currentLowestBid: "Lowest Discount Bid",
    placeBid: "Place Bid (Discount Amount)",
    winningMember: "Payout Recipient",
    payoutAmount: "Net Payout Released",
    runDrawBtn: "Execute Lucky Draw",
    auctionNotice: "In Bidding mode, the member offering the lowest payout discount wins early access."
  },
  ur: {
    // General
    appName: "کفالہ کمیٹی سسٹم",
    appSubTitle: "باہمی بچت و کمیٹی منیجمنٹ سافٹ ویئر",
    welcome: "خوش آمدید",
    dashboard: "ڈیش بورڈ",
    adminDashboard: "ایڈمن ڈیش بورڈ",
    userPortal: "ممبر پورٹل",
    login: "لاگ ان کریں",
    signup: "اکاؤنٹ بنائیں",
    logout: "لاگ آؤٹ",
    switchRole: "رول تبدیل کریں (ڈیمو)",
    language: "زبان",
    english: "English",
    urdu: "اردو",
    activeRole: "موجودہ رول",
    admin: "ایڈمن",
    user: "ممبر",
    status: "حالت",
    actions: "اقدامات",
    viewDetails: "تفصیلات دیکھیں",
    close: "بند کریں",
    cancel: "منسوخ",
    confirm: "تصدیق کریں",
    save: "محفوظ کریں",
    pending: "زیر التواء",
    approved: "منظور شدہ",
    rejected: "مسترد",
    completed: "مکمل",
    amount: "رقم",
    date: "تاریخ",
    month: "مہینہ",
    monthNum: "مہینہ {{num}}",
    
    // Landing Page
    heroTitle: "جدید، محفوظ اور شفاف کمیٹی منیجمنٹ سسٹم",
    heroDesc: "اپنی بچت کمیٹی (بی سی / قرعہ اندازی) کو مکمل شفافیت، آن لائن ادائیگی اور بولی کے ساتھ آسانی سے چلائیں۔",
    getStarted: "ابھی شروع کریں",
    exploreCommittees: "کمیٹیاں دیکھیں",
    howItWorks: "یہ کیسے کام کرتا ہے؟",
    step1Title: "۱۔ کمیٹی بنائیں یا شامل ہوں",
    step1Desc: "اپنی مرضی کی ماہانہ رقم اور عرصے کے مطابق کمیٹی منتخب کریں۔",
    step2Title: "۲۔ ماہانہ قسط جمع کروائیں",
    step2Desc: "ہر ماہ اپنی قسط کی رسید آن لائن اپ لوڈ کریں۔",
    step3Title: "۳۔ بولی یا قرعہ اندازی",
    step3Desc: "ہر ماہ کی کمیٹی کا لکی ڈرا یا بولی کے ذریعے شفاف فیصلہ۔",
    featuresTitle: "اہم خصوصیات",
    feat1: "ڈوئل رول (ایڈمن اور عام ممبر)",
    feat2: "لائیو بولی اور لکی ڈرا انجن",
    feat3: "اردو اور انگریزی زبان کی فوری تبدیلی",
    feat4: "آن لائن پیمنٹ رسید کی تصدیق",
    
    // Auth
    loginTitle: "اپنے اکاؤنٹ میں لاگ ان کریں",
    signupTitle: "نیا ممبر اکاؤنٹ بنائیں",
    emailLabel: "ای میل ایڈریس",
    passwordLabel: "پاس ورڈ",
    nameLabel: "پورا نام",
    phoneLabel: "فون نمبر",
    selectRole: "ابتدائی رول منتخب کریں",
    demoCredentials: "ڈیمو اکاؤنٹس خودکار بھرنے کے لیے نیچے کلک کریں:",
    asAdmin: "بطور ایڈمن بھریں",
    asUser: "بطور ممبر بھریں",
    dontHaveAccount: "کیا آپ کا اکاؤنٹ نہیں ہے؟",
    alreadyHaveAccount: "کیا پہلے سے اکاؤنٹ موجود ہے؟",
    
    // Navigation / Sidebar
    navOverview: "خلاصہ",
    navCommittees: "تمام کمیٹیاں",
    navCreateCommittee: "نئی کمیٹی بنائیں",
    navPayments: "ادائیگیوں کی تصدیق",
    navDraws: "قرعہ اندازی و بولی",
    navMembers: "ممبران کی فہرست",
    navMyCommittees: "میری کمیٹیاں",
    navPayInstallment: "قسط جمع کروائیں",
    navMyPayouts: "میرا کمیٹی پے آؤٹ",
    navTransactions: "ادائیگیوں کی تاریخ",

    // Admin Dashboard Stats
    totalActiveCommittees: "فعال کمیٹیاں",
    totalPoolVolume: "کل کمیٹی فنڈ",
    pendingPaymentsCount: "منتظر کیش قسطیں",
    disbursedPayouts: "تقسیم شدہ رقم",
    quickActions: "فوری اقدامات",
    createNewCommittee: "+ نئی کمیٹی شروع کریں",
    runMonthlyDraw: "⚡ ماہانہ قرعہ اندازی کریں",
    verifyReceipts: "✓ رسیدیں چیک کریں",
    recentActivity: "حالیہ سرگرمیاں",
    
    // User Dashboard Stats
    myTotalInvested: "کل جمع شدہ قسطیں",
    myJoinedCommittees: "شامل کمیٹیاں",
    nextPaymentDue: "اگلی قسط کی تاریخ",
    claimablePayout: "دستیاب رقم",
    payDueNow: "ماہانہ قسط جمع کریں",
    submitBidNow: "کمیٹی پر بولی لگائیں",

    // Committee Details
    committeeName: "کمیٹی کا نام",
    totalPoolAmount: "کمیٹی کی کل رقم",
    monthlyInstallment: "ماہانہ قسط",
    totalMonths: "مدت (مہینے)",
    membersCount: "ارکان کی تعداد",
    drawType: "طریقہ کار",
    lotteryDraw: "لکی ڈرا",
    biddingAuction: "بولی سسٹم",
    startDate: "شروعات کی تاریخ",
    creator: "منتظم",
    joinCommittee: "کمیٹی میں شامل ہوں",
    alreadyJoined: "شامل ہیں",
    membersJoined: "شامل ممبران",

    // Create Committee Modal
    createCommitteeTitle: "نئی بچت کمیٹی شروع کریں",
    enterName: "مثلاً: گولڈ سیونگ کمیٹی ۲۰۲۶",
    enterPool: "کل رقم (مثلاً: 500,000)",
    enterInstallment: "ماہانہ قسط (مثلاً: 50,000)",
    enterDuration: "کل مہینے (مثلاً: 10)",
    submitCreate: "کمیٹی جاری کریں",

    // Payments
    paymentProof: "ادائیگی کا ثبوت / رسید",
    uploadProof: "رسید کی تصویر اپ لوڈ کریں",
    bankTransfer: "بینک ٹرانسفر / ایزی پیسہ / جاز کیش",
    txId: "ٹرانزیکشن ID / ریفرنس نمبر",
    submitPayment: "تصدیق کے لیے جمع کریں",
    approvePayment: "ادائیگی منظور کریں",
    rejectPayment: "ادائیگی مسترد کریں",

    // Draws & Bidding
    drawModalTitle: "ماہانہ کمیٹی پے آؤٹ کی تقسیم",
    selectWinner: "قرعہ اندازی کے ذریعے فاتح منتخب کریں",
    currentLowestBid: "سب سے کم بولی (ڈسکاؤنٹ)",
    placeBid: "بولی لگائیں (ڈسکاؤنٹ رقم)",
    winningMember: "کمیٹی وصول کنندہ",
    payoutAmount: "وصول شدہ خالص رقم",
    runDrawBtn: "لکی ڈرا چلوائیں",
    auctionNotice: "بولی سسٹم میں جو ممبر سب سے کم رقم کی بولی پیش کرے گا، اسے پہلے کمیٹی دی جائے گی۔"
  }
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState('en');

  useEffect(() => {
    const savedLang = localStorage.getItem('app_lang');
    if (savedLang) {
      setLang(savedLang);
    }
  }, []);

  const toggleLanguage = () => {
    const newLang = lang === 'en' ? 'ur' : 'en';
    setLang(newLang);
    localStorage.setItem('app_lang', newLang);
  };

  const setLanguage = (newLang) => {
    setLang(newLang);
    localStorage.setItem('app_lang', newLang);
  };

  const t = (key, params = {}) => {
    let text = translations[lang]?.[key] || translations['en']?.[key] || key;
    Object.keys(params).forEach((paramKey) => {
      text = text.replace(`{{${paramKey}}}`, params[paramKey]);
    });
    return text;
  };

  const isRtl = lang === 'ur';

  return (
    <LanguageContext.Provider value={{ lang, toggleLanguage, setLanguage, t, isRtl }}>
      <div dir={isRtl ? 'rtl' : 'ltr'} className={isRtl ? 'font-urdu' : 'font-sans'}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
