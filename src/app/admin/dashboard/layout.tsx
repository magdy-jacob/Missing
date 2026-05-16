import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'لوحة التحكم للمسؤول',
  description: 'إدارة منظومة الافتقاد، متابعة نشاط الخدام، وإصدار التقارير الإحصائية للكنيسة.',
};

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
