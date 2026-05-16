import { cn } from '@/lib/utils';

interface AvatarInitialsProps {
  initials?: string;
  name?: string;
  color?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const sizes = { 
  sm: 'w-8 h-8 text-xs', 
  md: 'w-10 h-10 text-sm', 
  lg: 'w-14 h-14 text-lg',
  xl: 'w-16 h-16 text-xl'
};

export function AvatarInitials({ initials, name, color = '#4A235A', size = 'md', className }: AvatarInitialsProps) {
  const displayValue = (initials || name || "?")
    .split(' ')
    .filter(Boolean)
    .map(word => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className={cn('rounded-full flex items-center justify-center font-bold text-white shadow-md flex-shrink-0', sizes[size], className)}
      style={{ backgroundColor: color }}>
      {displayValue}
    </div>
  );
}
