import { cn } from '@/lib/utils';

interface ProgressBarProps {
  value: number; // 0-100
  className?: string;
  showLabel?: boolean;
}

export function ProgressBar({ value, className, showLabel = true }: ProgressBarProps) {
  const color = value >= 70 ? 'bg-[var(--success)]' : value >= 30 ? 'bg-[var(--warning)]' : 'bg-[var(--danger)]';
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="flex-1 h-2 bg-border rounded-full overflow-hidden">
        <div className={cn('h-full rounded-full transition-all duration-500', color)}
          style={{ width: `${Math.min(100, value)}%` }} />
      </div>
    </div>
  );
}
