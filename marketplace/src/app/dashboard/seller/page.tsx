'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function SellerDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
  });

  useEffect(() => {
    if (status === 'unauthenticated' || (session && session.user.role !== 'seller')) {
      router.push('/login');
    }
  }, [session, status, router]);

  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-white text-xl">در حال بارگذاری...</div>
      </div>
    );
  }

  if (!session || session.user.role !== 'seller') {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">پنل فروشندگان</h1>
        <p className="text-slate-400">فروشگاه: {session.user.sellerStoreName || 'فروشگاه شما'}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { title: 'محصولات', value: stats.totalProducts, icon: '📦', color: 'from-green-500 to-emerald-500' },
          { title: 'سفارشات', value: stats.totalOrders, icon: '🛒', color: 'from-purple-500 to-pink-500' },
          { title: 'در انتظار', value: stats.pendingOrders, icon: '⏳', color: 'from-yellow-500 to-orange-500' },
          { title: 'فروش کل', value: `${stats.totalRevenue.toLocaleString()} تومان`, icon: '💰', color: 'from-blue-500 to-cyan-500' },
        ].map((stat, index) => (
          <div key={index} className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl">{stat.icon}</span>
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center`}>
                <span className="text-white font-bold text-lg">{stat.value}</span>
              </div>
            </div>
            <h3 className="text-slate-400 text-sm mb-1">{stat.title}</h3>
          </div>
        ))}
      </div>

      {/* Dashboard Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Product Management */}
        <div className="glass-card rounded-2xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">مدیریت محصولات</h2>
          <div className="space-y-3">
            <button className="w-full px-4 py-3 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 text-white transition flex items-center justify-between">
              <span>لیست محصولات من</span>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <button className="w-full px-4 py-3 rounded-xl btn-gradient text-white transition">
              افزودن محصول جدید
            </button>
          </div>
        </div>

        {/* Order Management */}
        <div className="glass-card rounded-2xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">مدیریت سفارشات</h2>
          <div className="space-y-3">
            <button className="w-full px-4 py-3 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 text-white transition flex items-center justify-between">
              <span>سفارشات جدید</span>
              <span className="px-2 py-1 bg-red-500/20 text-red-400 rounded-lg text-xs">۲ جدید</span>
            </button>
            <button className="w-full px-4 py-3 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 text-white transition flex items-center justify-between">
              <span>همه سفارشات</span>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* SMS Panel */}
        <div className="glass-card rounded-2xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">پنل پیامکی</h2>
          <p className="text-slate-400 text-sm mb-4">ارسال پیامک به مشتریان برای اطلاع‌رسانی سفارشات و تخفیف‌ها</p>
          <button 
            onClick={() => router.push('/dashboard/seller/sms')}
            className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white transition flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
            ارسال پیامک
          </button>
        </div>

        {/* Store Settings */}
        <div className="glass-card rounded-2xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">تنظیمات فروشگاه</h2>
          <div className="space-y-3">
            <button className="w-full px-4 py-3 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 text-white transition flex items-center justify-between">
              <span>ویرایش اطلاعات فروشگاه</span>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <button className="w-full px-4 py-3 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 text-white transition flex items-center justify-between">
              <span>گزارش فروش</span>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
