import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'لوحة التحكم للخادم',
  description: 'متابعة تكليفات الافتقاد، تسجيل الزيارات، وإدارة ملفات المخدومين.',
};

export default function ServantDashboardLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
