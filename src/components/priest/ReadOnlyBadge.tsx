'use client';

import React from 'react';
import { Eye } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/utils';

interface ReadOnlyBadgeProps {
  className?: string;
  showText?: boolean;
}

export function ReadOnlyBadge({ className, showText = true }: ReadOnlyBadgeProps) {
  const { t, isRTL } = useLanguage();

  return (
    <div 
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/50 shadow-sm animate-pulse-slow",
        className
      )}
    >
      <Eye size={14} className="flex-shrink-0" />
      {showText && (
        <span className="text-[10px] md:text-xs font-bold uppercase tracking-wider">
          {t('nav.view_only')}
        </span>
      )}
    </div>
  );
}
