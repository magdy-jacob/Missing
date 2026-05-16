import { Metadata } from 'next';
import LandingContent from '@/components/landing/LandingContent';

export const metadata: Metadata = {
  title: 'الرئيسية | نظام الافتقاد الكنسي الذكي',
  description: 'المنصة الرقمية المتكاملة لإدارة وافتقاد شعب الكنيسة الأرثوذكسية القبطية. تواصل روحي أعمق، رعاية أفضل، وتنظيم أسهل.',
  openGraph: {
    title: 'نظام الافتقاد الكنسي | رؤية جديدة للخدمة',
    description: 'اكتشف كيف يساعد نظامنا الكنائس في تنظيم بيانات الشعب ومتابعة الافتقاد بدقة واحترافية.',
    images: [
      {
        url: '/church_system_hero_1778522736810.png',
        width: 1200,
        height: 630,
        alt: 'Church Follow-up System Preview',
      },
    ],
  },
};

export default function Home() {
  return <LandingContent />;
}
