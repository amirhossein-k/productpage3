'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function HomePage() {
  const { data: session } = useSession();
  const router = useRouter();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20">
      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-16">
        
        {/* Product Showcase */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div 
            className="product-stage-container rounded-3xl h-[420px] sm:h-[480px] flex items-center justify-center p-6 select-none"
            style={{
              background: 'radial-gradient(circle at 50% 30%, rgba(30, 80, 180, 0.25) 0%, rgba(10, 16, 32, 0.85) 60%, rgba(5, 7, 14, 0.95) 100%)',
              border: '1px solid rgba(80, 140, 255, 0.25)',
              boxShadow: '0 0 50px rgba(20, 70, 180, 0.25), inset 0 0 80px rgba(10, 30, 80, 0.4), inset 0 1px 2px rgba(255, 255, 255, 0.25)',
            }}
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white mb-4">ساعت هوشمند پرو ایکس</h2>
              <p className="text-slate-300 mb-6">پیشرفته‌ترین ساعت هوشمند ورزشی با طراحی آینده‌نگرانه</p>
              <button className="btn-gradient px-8 py-3 rounded-xl text-white font-bold">
                مشاهده محصول
              </button>
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="lg:col-span-6 space-y-6">
          <div className="glass-card rounded-3xl p-6 sm:p-8">
            <h1 className="text-2xl sm:text-3xl font-black text-white mb-4">
              ساعت هوشمند ورزشی پرو ایکس مدل تیتانیوم ۲۰۲۵
            </h1>
            
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-5 h-5 text-yellow-400 star-glow" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-slate-400 text-sm">(۱۲۷ نظر)</span>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 text-slate-300">
                <svg className="w-5 h-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>ضمانت اصالت کالا</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <svg className="w-5 h-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>ارسال سریع ۲۴ ساعته</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <svg className="w-5 h-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
                <span>پرداخت امن</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 btn-gradient px-6 py-3.5 rounded-xl text-white font-bold text-lg hover:scale-105 transition">
                افزودن به سبد خرید
              </button>
              <button className="px-6 py-3.5 rounded-xl glass-card text-white font-semibold hover:bg-slate-700/50 transition">
                علاقه‌مندی
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {[
          { icon: '🚀', title: 'ارسال سریع', desc: 'تحویل ۲۴ ساعته در تهران' },
          { icon: '🛡️', title: 'ضمانت اصالت', desc: 'تضمین بازگشت وجه' },
          { icon: '💬', title: 'پشتیبانی ۲۴/۷', desc: 'پاسخگویی در تمام روزها' },
        ].map((feature, index) => (
          <div key={index} className="glass-card rounded-2xl p-6 text-center hover:scale-105 transition">
            <div className="text-4xl mb-4">{feature.icon}</div>
            <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
            <p className="text-slate-400 text-sm">{feature.desc}</p>
          </div>
        ))}
      </div>

      {/* Welcome Message for Logged In Users */}
      {session && (
        <div className="glass-card rounded-2xl p-6 text-center mb-8">
          <h2 className="text-xl font-bold text-white mb-2">
            سلام {session.user.name} عزیز! 👋
          </h2>
          <p className="text-slate-300 mb-4">به تکنوشاپ خوش آمدید</p>
          <div className="flex flex-wrap justify-center gap-4">
            {session.user.role === 'admin' && (
              <button
                onClick={() => router.push('/dashboard/admin')}
                className="btn-gradient px-6 py-2 rounded-xl text-white font-medium"
              >
                ورود به پنل ادمین
              </button>
            )}
            {session.user.role === 'seller' && (
              <button
                onClick={() => router.push('/dashboard/seller')}
                className="btn-gradient px-6 py-2 rounded-xl text-white font-medium"
              >
                ورود به پنل فروشنده
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
