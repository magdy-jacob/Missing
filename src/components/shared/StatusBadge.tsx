import { cn } from '@/lib/utils';
import type { PersonStatus, VisitStatus, ConfessionStatus } from '@/types';

type BadgeVariant = PersonStatus | VisitStatus | ConfessionStatus;

const MAP: Record<BadgeVariant, { label: string; labelAr: string; cls: string }> = {
  active:          { label: 'Active',        labelAr: 'نشط',           cls: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  inactive:        { label: 'Inactive',      labelAr: 'غير نشط',       cls: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400' },
  transferred:     { label: 'Transferred',   labelAr: 'منقول',         cls: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' },
  deceased:        { label: 'Deceased',      labelAr: 'انتقل للرب',    cls: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' },
  visited:         { label: 'Visited',       labelAr: 'تمت الزيارة',   cls: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  pending:         { label: 'Pending',       labelAr: 'في الانتظار',   cls: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  overdue:         { label: 'Overdue',       labelAr: 'متأخر',         cls: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
  never:           { label: 'Never',         labelAr: 'لم يُزار',      cls: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
  regular:         { label: 'Regular',       labelAr: 'منتظم',         cls: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  irregular:       { label: 'Irregular',     labelAr: 'غير منتظم',     cls: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  not_confessing:  { label: 'No Confession', labelAr: 'لا يعترف',      cls: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
};

interface StatusBadgeProps {
  variant: BadgeVariant;
  lang?: 'ar' | 'en';
  className?: string;
}

export function StatusBadge({ variant, lang = 'ar', className }: StatusBadgeProps) {
  const cfg = MAP[variant] ?? { label: variant, labelAr: variant, cls: 'bg-gray-100 text-gray-600' };
  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold', cfg.cls, className)}>
      {lang === 'ar' ? cfg.labelAr : cfg.label}
    </span>
  );
}
