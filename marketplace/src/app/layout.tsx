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
      <body className="antialiased min-h-full">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
