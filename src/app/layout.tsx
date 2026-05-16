import type { Metadata } from 'next';
import { Cairo, Inter } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import { LanguageProvider } from '@/contexts/LanguageContext';
import './globals.css';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    template: '%s | نظام الافتقاد الكنسي',
    default: 'نظام الافتقاد الكنسي | كنيسة الشهداء',
  },
  description: 'المنصة الرقمية المتكاملة لإدارة وافتقاد شعب الكنيسة الأرثوذكسية القبطية. تنظيم، متابعة، وتقارير ذكية لخدمة أفضل.',
  keywords: ['كنيسة', 'افتقاد', 'نظام إداري', 'أقباط', 'خدمة', 'Church', 'Follow-up', 'Coptic', 'Pastoral Care', 'Admin Dashboard'],
  authors: [{ name: 'Antigravity' }],
  metadataBase: new URL('https://church-followup.app'),
  openGraph: {
    title: 'نظام الافتقاد الكنسي الذكي',
    description: 'رؤية جديدة لخدمة الافتقاد تعتمد على البيانات والتقارير الذكية لدعم الكهنة والخدام.',
    url: 'https://church-followup.app',
    siteName: 'Church Follow-up System',
    locale: 'ar_EG',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'نظام الافتقاد الكنسي الذكي',
    description: 'رؤية جديدة لخدمة الافتقاد تعتمد على البيانات والتقارير الذكية.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning
      className={`${cairo.variable} ${inter.variable}`}>
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange={false}>
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
