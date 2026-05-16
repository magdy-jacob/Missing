import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'سجل الخدام',
  description: 'إدارة بيانات خدام الكنيسة ومتابعة أدائهم وتكليفاتهم.',
};

export default function AdminServantsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
