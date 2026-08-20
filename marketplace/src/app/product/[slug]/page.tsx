'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  discount: number;
  category: string;
  brand: string;
  images: string[];
  colors: { name: string; hex: string }[];
  stock: number;
  maxStock: number;
  rating: number;
  reviewCount: number;
  salesCount: number;
  features: string[];
  specs: { label: string; value: string }[];
  reviews: Review[];
}

interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  verified: boolean;
  content: string;
  likes: number;
}

const mockProduct: Product = {
  _id: '1',
  name: 'ساعت هوشمند ورزشی پرو ایکس',
  description: 'مجهز به سنسور ضربان قلب، پایش اکسیژن خون و GPS داخلی؛ همراه حرفه‌ای شما در هر تمرین.',
  price: 799000,
  originalPrice: 920000,
  discount: 13,
  category: 'پوشیدنی هوشمند',
  brand: 'تکنوشاپ',
  images: ['⌚', '🏃', '💓', '📦'],
  colors: [
    { name: 'مشکی کلاسیک', hex: 'radial-gradient(circle at 35% 30%, #3a3f4c, #0c0e13)' },
    { name: 'آبی اقیانوسی', hex: 'radial-gradient(circle at 35% 30%, #4a8dff, #123a8f)' },
    { name: 'نقره‌ای متال', hex: 'radial-gradient(circle at 35% 30%, #f0f4fb, #97a3b8)' },
    { name: 'رزگلد', hex: 'radial-gradient(circle at 35% 30%, #ffb3a4, #b4574e)' },
  ],
  stock: 7,
  maxStock: 25,
  rating: 4.6,
  reviewCount: 218,
  salesCount: 1200,
  features: [
    { icon: '📡', title: 'GPS داخلی', desc: 'ثبت مسیر دوچرخه‌سویری و دویدن بدون نیاز به گوشی' },
    { icon: '💧', title: 'مقاومت ۵ATM', desc: 'شنای آزاد تا عمق ۵۰ متری بدون هیچ نگرانی' },
    { icon: '🔋', title: 'باتری ۱۲ روزه', desc: 'یک بار شارژ، نزدیک به دو هفته استفاده مداوم' },
    { icon: '🏋️', title: '۱۲۰ حالت ورزشی', desc: 'از یوگا تا کراس‌فیت، با تحلیل دقیق کالری و زمان' },
  ],
  specs: [
    { label: 'صفحه‌نمایش', value: '۱٫۴۳ اینچ AMOLED' },
    { label: 'عمر باتری', value: 'تا ۱۲ روز استفاده مداوم' },
    { label: 'مقاومت در برابر آب', value: '۵ اتمسفر (5ATM)' },
    { label: 'سنسورها', value: 'ضربان قلب، SpO2، GPS' },
    { label: 'اتصال', value: 'بلوتوث ۵٫۳' },
    { label: 'وزن', value: '۳۸ گرم' },
    { label: 'سازگاری', value: 'Android 8+ / iOS 13+' },
    { label: 'حالت‌های ورزشی', value: '۱۲۰ حالت' },
  ],
  reviews: [
    {
      id: '1',
      author: 'سارا محمدی',
      avatar: 'س',
      rating: 5,
      date: '۲ هفته پیش',
      verified: true,
      content: 'بعد از یک ماه استفاده روزانه، باتری واقعاً عالی عمل می‌کنه. سنسور ضربان قلب با دستگاه پزشکی مقایسه کردم و اختلافش زیر یک واحد بود. برای دویدن با GPS داخلی فوق‌العاده‌ست.',
      likes: 24,
    },
    {
      id: '2',
      author: 'امیر رضایی',
      avatar: 'ا',
      rating: 4,
      date: '۱ ماه پیش',
      verified: true,
      content: 'کیفیت ساخت و صفحه نمایش در این قیمت بی‌رقیب‌ه. فقط کاش اپلیکیشن فارسی‌سازی کامل‌تری داشت. در کل از خریدم راضی‌ام و بند سیلیکونی‌اش خیلی راحته.',
      likes: 17,
    },
  ],
};

const thumbnailLabels = ['نمای اصلی', 'حالت ورزشی', 'سنسور سلامت', 'اقلام همراه'];

export default function ProductPage() {
  const params = useParams();
  const [product] = useState<Product>(mockProduct);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState('desc');
  const [cartCount, setCartCount] = useState(1);
  const [countdown, setCountdown] = useState({ h: 14, m: 23, s: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev.s > 0) return { ...prev, s: prev.s - 1 };
        if (prev.m > 0) return { h: prev.h, m: prev.m - 1, s: 59 };
        if (prev.h > 0) return { h: prev.h - 1, m: 59, s: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAddToCart = () => {
    setCartCount(prev => prev + quantity);
    showToast('محصول به سبد خرید اضافه شد');
  };

  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
  };

  const showToast = (message: string) => {
    const toast = document.getElementById('toast');
    if (toast) {
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 3000);
    }
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString('fa-IR');
  };

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    return (
      <span className="text-amber-400 text-sm tracking-tighter">
        {'★'.repeat(fullStars)}
        {hasHalf ? '½' : ''}
        {'☆'.repeat(5 - fullStars - (hasHalf ? 1 : 0))}
      </span>
    );
  };

  return (
    <div className="dot-grid text-white overflow-x-hidden min-h-screen">
      {/* Header */}
      <header className="glass-strong sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-800 flex items-center justify-center text-xl shadow-lg shadow-blue-900/50">⌚</div>
            <span className="text-xl font-extrabold tracking-tight">{product.brand}</span>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-sm text-gray-300">
            <a href="#" className="hover:text-white transition">شگفت‌انگیزها</a>
            <a href="#" className="hover:text-white transition">موبایل</a>
            <a href="#" className="text-blue-400 font-bold border-b-2 border-blue-400 pb-0.5">پوشیدنی</a>
            <a href="#" className="hover:text-white transition">لوازم جانبی</a>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 w-64 focus-within:border-blue-400/60 transition">
              <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-4.35-4.35M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z" />
              </svg>
              <input type="text" placeholder="جستجوی محصول..." className="bg-transparent outline-none text-sm w-full placeholder:text-gray-500" />
            </div>
            <button className="relative nav-btn rounded-full flex items-center justify-center !w-11 !h-11">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z" />
              </svg>
              <span className="cart-badge absolute -top-1 -left-1 w-5 h-5 rounded-full bg-gradient-to-b from-blue-400 to-blue-600 text-[10px] font-bold flex items-center justify-center">
                {cartCount.toLocaleString('fa-IR')}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto px-4 sm:px-8 pt-6 sm:pt-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-400 mb-6">
          <a href="/" className="hover:text-blue-400 transition">خانه</a>
          <span className="text-gray-600">/</span>
          <a href="#" className="hover:text-blue-400 transition">پوشیدنی هوشمند</a>
          <span className="text-gray-600">/</span>
          <span className="text-gray-200">{product.name}</span>
        </div>

        {/* Product Hero */}
        <div className="grid lg:grid-cols-2 gap-8 xl:gap-14 items-start">
          {/* Gallery */}
          <section className="reveal in">
            <div className="glass-panel rounded-[2rem] p-6 sm:p-10 h-[340px] sm:h-[420px] flex items-center justify-center relative overflow-hidden" style={{ transformStyle: 'preserve-3d' }}>
              <span className="absolute top-4 right-4 z-10 bg-gradient-to-b from-red-500 to-red-700 text-white text-xs font-bold px-4 py-1.5 rounded-lg shadow-lg">
                ٪{product.discount.toLocaleString('fa-IR')} تخفیف
              </span>
              <span className="absolute top-4 left-4 z-10 bg-gradient-to-b from-blue-400 to-blue-600 text-white text-xs font-bold px-4 py-1.5 rounded-lg shadow-lg">جدید</span>

              <span className="sparkle text-xl" style={{ top: '18%', right: '22%' }}>✦</span>
              <span className="sparkle text-sm" style={{ top: '30%', left: '18%', animationDelay: '.8s' }}>✦</span>
              <span className="sparkle text-lg" style={{ bottom: '28%', right: '14%', animationDelay: '1.6s' }}>✦</span>

              <div className="floor-glow absolute bottom-6 w-56 h-14"></div>
              <div className="stage-img prod-img relative z-[1]">{product.images[selectedImage]}</div>

              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[11px] text-blue-200/60 bg-white/5 border border-white/10 rounded-full px-3 py-1">
                {thumbnailLabels[selectedImage]}
              </span>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3 mt-4">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`thumb glass-card rounded-2xl w-20 h-20 shrink-0 flex flex-col items-center justify-center gap-1 ${selectedImage === idx ? 'active' : ''}`}
                >
                  <span className="text-3xl">{img}</span>
                  <span className="text-[9px] text-gray-400">{thumbnailLabels[idx]}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Info */}
          <section className="reveal in">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="text-[11px] font-bold bg-blue-500/15 text-blue-300 border border-blue-400/30 rounded-full px-3 py-1">
                {product.category}
              </span>
              <span className="flex items-center gap-1 text-[11px] text-emerald-300 bg-emerald-500/10 border border-emerald-400/30 rounded-full px-3 py-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> موجود در انبار
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-snug">{product.name}</h1>
            <p className="text-gray-400 text-sm mt-2 leading-7">{product.description}</p>

            <div className="flex items-center gap-3 mt-4">
              {renderStars(product.rating)}
              <span className="text-sm font-bold">{product.rating.toLocaleString('fa-IR')}</span>
              <a href="#tabs" className="text-xs text-gray-400 hover:text-blue-300 transition border-b border-dashed border-gray-600 pb-0.5">
                ({product.reviewCount.toLocaleString('fa-IR')} دیدگاه)
              </a>
              <span className="text-gray-700">|</span>
              <span className="text-xs text-gray-400">
                فروش: <b className="text-gray-200">+{product.salesCount.toLocaleString('fa-IR')} عدد</b>
              </span>
            </div>

            {/* Price + Countdown */}
            <div className="glass-card rounded-2xl p-5 mt-6 !transform-none hover:!transform-none">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="text-xs text-gray-500 line-through mb-1">
                    {formatPrice(product.originalPrice)} تومان
                  </div>
                  <div className="text-3xl sm:text-4xl font-black">
                    {formatPrice(product.price)} <span className="text-sm font-medium text-gray-300">تومان</span>
                  </div>
                </div>
                <div className="text-left">
                  <div className="text-[11px] text-gray-400 mb-1.5">⏳ پایان تخفیف ویژه تا:</div>
                  <div className="flex items-center gap-1.5 font-bold text-lg tabular-nums" dir="ltr">
                    <div className="t-box rounded-lg px-2 py-1 text-center">{countdown.h.toLocaleString('fa-IR').padStart(2, '۰')}</div>
                    <span className="text-gray-500">:</span>
                    <div className="t-box rounded-lg px-2 py-1 text-center">{countdown.m.toLocaleString('fa-IR').padStart(2, '۰')}</div>
                    <span className="text-gray-500">:</span>
                    <div className="t-box rounded-lg px-2 py-1 text-center text-blue-300">{countdown.s.toLocaleString('fa-IR').padStart(2, '۰')}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Color Selection */}
            <div className="mt-6">
              <div className="text-sm text-gray-300 mb-3">
                رنگ بند: <b id="colorName" className="text-white">{product.colors[selectedColor].name}</b>
              </div>
              <div className="flex gap-3">
                {product.colors.map((color, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedColor(idx)}
                    className={`swatch w-9 h-9 rounded-full ${selectedColor === idx ? 'active' : ''}`}
                    style={{ background: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 mt-7">
              <div className="flex items-center glass-card rounded-xl !transform-none hover:!transform-none">
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="qbtn w-11 h-12 rounded-r-xl text-xl text-blue-300"
                >+</button>
                <span className="w-10 text-center font-bold">{quantity.toLocaleString('fa-IR')}</span>
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  className="qbtn w-11 h-12 rounded-l-xl text-xl text-blue-300"
                >−</button>
              </div>
              <button
                onClick={handleAddToCart}
                className="cta-btn flex-1 h-12 rounded-xl font-bold text-sm sm:text-base flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.5l2.1 12.6a1.5 1.5 0 0 0 1.48 1.25h9.6a1.5 1.5 0 0 0 1.47-1.19L20.25 7.5H5.1M9 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm8.25 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                </svg>
                افزودن به سبد خرید
              </button>
              <button
                onClick={toggleWishlist}
                className={`wish-btn glass-card rounded-xl w-12 h-12 flex items-center justify-center text-gray-300 !transform-none ${isWishlisted ? 'active' : ''}`}
                title="علاقه‌مندی"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                </svg>
              </button>
            </div>

            {/* Stock Progress */}
            <div className="mt-6">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-orange-300 font-bold">
                  🔥 تنها {product.stock.toLocaleString('fa-IR')} عدد در انبار باقی مانده
                </span>
                <span className="text-gray-500">ظرفیت: {product.maxStock.toLocaleString('fa-IR')}</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                <div
                  className="stock-fill h-full rounded-full"
                  style={{ width: `${(product.stock / product.maxStock) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Perks */}
            <div className="grid grid-cols-3 gap-3 mt-7">
              <div className="glass-card rounded-xl p-3 text-center !transform-none hover:!transform-none">
                <div className="text-2xl mb-1">🚀</div>
                <div className="text-[11px] text-gray-300 leading-5">
                  ارسال سریع<br />
                  <span className="text-gray-500">تحویل ۲۴ ساعته تهران</span>
                </div>
              </div>
              <div className="glass-card rounded-xl p-3 text-center !transform-none hover:!transform-none">
                <div className="text-2xl mb-1">🛡️</div>
                <div className="text-[11px] text-gray-300 leading-5">
                  گارانتی ۱۸ ماهه<br />
                  <span className="text-gray-500">شرکتی معتبر</span>
                </div>
              </div>
              <div className="glass-card rounded-xl p-3 text-center !transform-none hover:!transform-none">
                <div className="text-2xl mb-1">↩️</div>
                <div className="text-[11px] text-gray-300 leading-5">
                  ۷ روز ضمانت<br />
                  <span className="text-gray-500">بازگشت کالا</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Tabs Section */}
        <section id="tabs" className="reveal mt-14 sm:mt-20">
          <div className="flex flex-wrap gap-2 mb-6">
            <button
              onClick={() => setActiveTab('desc')}
              className={`tab-btn rounded-xl px-5 py-2.5 text-sm font-bold ${activeTab === 'desc' ? 'active' : 'text-gray-400 bg-white/5 border border-white/10'}`}
            >
              توضیحات
            </button>
            <button
              onClick={() => setActiveTab('specs')}
              className={`tab-btn rounded-xl px-5 py-2.5 text-sm font-bold ${activeTab === 'specs' ? 'active' : 'text-gray-400 bg-white/5 border border-white/10'}`}
            >
              مشخصات فنی
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`tab-btn rounded-xl px-5 py-2.5 text-sm font-bold ${activeTab === 'reviews' ? 'active' : 'text-gray-400 bg-white/5 border border-white/10'}`}
            >
              دیدگاه‌ها ({product.reviewCount.toLocaleString('fa-IR')})
            </button>
          </div>

          <div className="glass-panel rounded-3xl p-6 sm:p-10">
            {/* Description Tab */}
            {activeTab === 'desc' && (
              <div className="tab-panel active">
                <h2 className="text-xl font-extrabold mb-4">همراه هوشمند شما در هر قدم</h2>
                <p className="text-gray-300 text-sm leading-8 mb-6">
                  ساعت هوشمند ورزشی «پرو ایکس» با نمایشگر آمولد ۱٫۴۳ اینچی و روشنایی خیره‌کننده، تجربه‌ای فراتر از یک ساعت دیجیتال ارائه می‌دهد. این گجت با پایش لحظه‌ای ضربان قلب، اکسیژن خون و کیفیت خواب، تصویری کامل از وضعیت سلامتی شما ترسیم می‌کند.
                </p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {product.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-white/[.03] border border-white/5 rounded-xl p-4">
                      <span className="text-xl">{feature.icon}</span>
                      <div>
                        <b className="text-sm">{feature.title}</b>
                        <p className="text-xs text-gray-400 mt-1 leading-6">{feature.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Specs Tab */}
            {activeTab === 'specs' && (
              <div className="tab-panel active">
                <div className="grid md:grid-cols-2 gap-x-12">
                  {product.specs.map((spec, idx) => (
                    <div key={idx} className="flex justify-between py-3.5 border-b border-white/5 text-sm">
                      <span className="text-gray-400">{spec.label}</span>
                      <span className="font-medium">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Reviews Tab */}
            {activeTab === 'reviews' && (
              <div className="tab-panel active">
                <div className="grid lg:grid-cols-[280px,1fr] gap-8">
                  {/* Rating Summary */}
                  <div className="bg-white/[.03] border border-white/8 rounded-2xl p-6 h-fit">
                    <div className="text-5xl font-black text-blue-300">{product.rating.toLocaleString('fa-IR')}</div>
                    <div className="text-amber-400 mt-2">{renderStars(product.rating)}</div>
                    <div className="text-xs text-gray-400 mt-1 mb-5">از مجموع {product.reviewCount.toLocaleString('fa-IR')} دیدگاه</div>
                    <div className="space-y-2.5 text-xs">
                      {[
                        { stars: 5, percent: 72 },
                        { stars: 4, percent: 18 },
                        { stars: 3, percent: 6 },
                        { stars: 2, percent: 2 },
                        { stars: 1, percent: 2 },
                      ].map((item) => (
                        <div key={item.stars} className="flex items-center gap-2">
                          <span className="w-3 text-gray-400">{item.stars.toLocaleString('fa-IR')}</span>
                          <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <div className="bar-fill" style={{ width: `${item.percent}%` }}></div>
                          </div>
                          <span className="w-8 text-gray-500">٪{item.percent.toLocaleString('fa-IR')}</span>
                        </div>
                      ))}
                    </div>
                    <button className="w-full mt-6 cta-btn rounded-xl py-2.5 text-sm font-bold">ثبت دیدگاه شما</button>
                  </div>

                  {/* Review List */}
                  <div className="space-y-4">
                    {product.reviews.map((review) => (
                      <article key={review.id} className="bg-white/[.03] border border-white/8 rounded-2xl p-5">
                        <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-full bg-gradient-to-br flex items-center justify-center font-bold ${review.author.charAt(0) === 'س' ? 'from-blue-500 to-blue-800' : 'from-purple-500 to-purple-800'}`}>
                              {review.author.charAt(0)}
                            </div>
                            <div>
                              <b className="text-sm">{review.author}</b>
                              <div className="text-[11px] text-gray-500">
                                {review.date} • {review.verified && 'خرید تأیید شده'}
                              </div>
                            </div>
                          </div>
                          {renderStars(review.rating)}
                        </div>
                        <p className="text-sm text-gray-300 leading-7">{review.content}</p>
                        <button className="like-btn mt-3 text-[11px] text-gray-400 border border-white/10 rounded-full px-3 py-1 transition">
                          👍 مفید بود (<span>{review.likes.toLocaleString('fa-IR')}</span>)
                        </button>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Toast Notification */}
      <div id="toast" className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-blue-800 text-white px-6 py-3 rounded-xl shadow-2xl z-50 flex items-center gap-3">
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
        <span className="text-sm font-bold">محصول به سبد خرید اضافه شد</span>
      </div>
    </div>
  );
}
