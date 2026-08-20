'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function SMSPanelPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [formData, setFormData] = useState({
    phoneNumber: '',
    message: '',
    template: 'custom',
  });
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (status === 'unauthenticated' || !session) {
      router.push('/login');
    }
  }, [session, status, router]);

  const templates = [
    { id: 'custom', name: 'پیامک سفارشی' },
    { id: 'order_confirm', name: 'تایید سفارش' },
    { id: 'order_shipped', name: 'ارسال سفارش' },
    { id: 'discount', name: 'کد تخفیف' },
    { id: 'verification', name: 'کد تایید' },
  ];

  const handleTemplateChange = (templateId: string) => {
    setFormData({ ...formData, template: templateId });
    
    const messages: Record<string, string> = {
      order_confirm: 'سفارش شما با موفقیت ثبت شد.\nشماره پیگیری: {order_number}',
      order_shipped: 'سفارش شما ارسال شد.\nکد رهگیری: {tracking_code}',
      discount: 'کد تخفیف ویژه برای شما:\n{discount_code}\nتا {expiry_date} معتبر است.',
      verification: 'کد تایید شما: {code}\nاین کد را به کسی ندهید.',
    };

    if (messages[templateId]) {
      setFormData(prev => ({ ...prev, message: messages[templateId] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      // In a real app, this would call an API endpoint
      const response = await axios.post('/api/sms/send', {
        phoneNumber: formData.phoneNumber,
        message: formData.message,
      });

      setResult({
        success: true,
        message: 'پیامک با موفقیت ارسال شد',
      });
    } catch (error: any) {
      setResult({
        success: false,
        message: error.response?.data?.error || 'خطا در ارسال پیامک',
      });
    } finally {
      setLoading(false);
    }
  };

  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-white text-xl">در حال بارگذاری...</div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="glass-card rounded-3xl p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">پنل پیامکی</h1>
          <p className="text-slate-400">ارسال پیامک به مشتریان و کاربران</p>
        </div>

        {result && (
          <div className={`px-4 py-3 rounded-xl mb-6 ${
            result.success 
              ? 'bg-green-500/10 border border-green-500/50 text-green-400'
              : 'bg-red-500/10 border border-red-500/50 text-red-400'
          }`}>
            {result.message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Template Selection */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              قالب پیامک
            </label>
            <select
              value={formData.template}
              onChange={(e) => handleTemplateChange(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700/50 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition"
            >
              {templates.map((template) => (
                <option key={template.id} value={template.id}>
                  {template.name}
                </option>
              ))}
            </select>
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              شماره موبایل گیرنده
            </label>
            <input
              type="tel"
              value={formData.phoneNumber}
              onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
              required
              pattern="09[0-9]{9}"
              placeholder="09123456789"
              className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700/50 text-white placeholder-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              متن پیامک
            </label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
              rows={6}
              maxLength={500}
              placeholder="متن پیامک خود را وارد کنید..."
              className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700/50 text-white placeholder-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition resize-none"
            />
            <div className="flex justify-between mt-2 text-xs text-slate-400">
              <span>حداکثر ۵۰۰ کاراکتر</span>
              <span>{formData.message.length} کاراکتر</span>
            </div>
          </div>

          {/* Info Box */}
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4">
            <p className="text-blue-300 text-sm flex items-start gap-2">
              <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>
                برای ارسال پیامک انبوه به لیست مشتریان، لطفاً با پشتیبانی تماس بگیرید.
                <br />
                هزینه هر پیامک: ۲۰۰ تومان
              </span>
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full btn-gradient py-3.5 rounded-xl text-white font-bold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              'در حال ارسال...'
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                ارسال پیامک
              </>
            )}
          </button>
        </form>

        {/* Back Button */}
        <div className="mt-6">
          <button
            onClick={() => router.back()}
            className="w-full px-4 py-3 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 text-white transition"
          >
            بازگشت به پنل
          </button>
        </div>
      </div>
    </div>
  );
}
