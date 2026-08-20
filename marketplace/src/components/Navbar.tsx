'use client';

import { signIn, signOut, useSession } from 'next-auth/react';
import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const { data: session } = useSession();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="glass-nav sticky top-0 z-50 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 p-[1.5px] shadow-lg shadow-blue-500/25 group-hover:shadow-blue-500/40 transition">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                <svg className="w-6 h-6 text-cyan-400 group-hover:scale-110 transition duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="7"></circle>
                  <polyline points="12 9 12 12 13.5 13.5"></polyline>
                  <path d="M16.51 17.35l-.35 3.83a2 2 0 0 1-2 1.82H9.83a2 2 0 0 1-2-1.82l-.35-3.83m.01-10.7l.35-3.83A2 2 0 0 1 9.83 1h4.35a2 2 0 0 1 2 1.82l.35 3.83"></path>
                </svg>
              </div>
            </div>
            <div>
              <span className="text-xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-l from-white via-slate-100 to-slate-400">تکنوشاپ</span>
              <span className="block text-[10px] text-cyan-400 font-semibold tracking-widest uppercase -mt-1">PREMIUM TECH</span>
            </div>
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <Link href="/" className="hover:text-cyan-400 transition">صفحه نخست</Link>
          <Link href="/products" className="hover:text-cyan-400 transition">محصولات</Link>
          <Link href="/categories" className="hover:text-cyan-400 transition">دسته‌بندی‌ها</Link>
          <Link href="/deals" className="hover:text-cyan-400 transition">تخفیف‌های ویژه</Link>
          
          {session && (
            <>
              {session.user.role === 'admin' && (
                <Link href="/dashboard/admin" className="text-purple-400 hover:text-purple-300 transition">پنل ادمین</Link>
              )}
              {session.user.role === 'seller' && (
                <Link href="/dashboard/seller" className="text-green-400 hover:text-green-300 transition">پنل فروشنده</Link>
              )}
            </>
          )}
        </nav>

        {/* Auth & Cart Actions */}
        <div className="flex items-center gap-3">
          {session ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-300 hidden sm:inline">سلام، {session.user.name}</span>
              <button
                onClick={() => signOut({ callbackUrl: '/' })}
                className="px-4 py-2 rounded-xl bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700/50 text-slate-300 hover:text-red-400 transition text-sm"
              >
                خروج
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="px-4 py-2 rounded-xl bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700/50 text-slate-300 hover:text-white transition text-sm"
              >
                ورود
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 rounded-xl btn-gradient text-white text-sm font-medium"
              >
                ثبت‌نام
              </Link>
            </div>
          )}

          {/* Cart Button */}
          <button className="relative p-2.5 rounded-xl bg-gradient-to-r from-blue-600/20 to-cyan-500/20 hover:from-blue-600/30 hover:to-cyan-500/30 border border-blue-500/30 text-white transition flex items-center gap-2">
            <svg className="w-5 h-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span className="text-xs font-bold hidden sm:inline">سبد خرید</span>
            <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-[11px] font-bold flex items-center justify-center shadow-lg shadow-blue-600/50">۰</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
