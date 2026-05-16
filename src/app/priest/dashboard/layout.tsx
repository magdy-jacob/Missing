import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'لوحة التحكم للكاهن',
  description: 'متابعة الرعاية الروحية للشعب، الاطلاع على الحالات العاجلة، وتقارير الخدمة الشهرية.',
};

export default function PriestDashboardLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
