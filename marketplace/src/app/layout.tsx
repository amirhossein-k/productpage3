import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  title: "تکنوشاپ | فروشگاه آنلاین محصولات دیجیتال",
  description: "خرید آنلاین ساعت هوشمند، گجت‌های ورزشی و لوازم جانبی با بهترین قیمت",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link 
          rel="stylesheet" 
          href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800;900&display=swap" 
        />
      </head>
      <body className="antialiased min-h-full">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
