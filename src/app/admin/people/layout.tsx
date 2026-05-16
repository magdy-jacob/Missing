import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'سجل الشعب',
  description: 'إدارة بيانات شعب الكنيسة، تعديل الملفات الشخصية، وإضافة أعضاء جدد.',
};

export default function AdminPeopleLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
