'use client';

import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { mockServants } from '@/lib/mock-data';
import { ProgressBar } from '@/components/shared/ProgressBar';
import { AvatarInitials } from '@/components/shared/AvatarInitials';
import { cn } from '@/lib/utils';
import { ChevronRight, MoreHorizontal } from 'lucide-react';
import { getAvatarColor } from '@/lib/date-utils';
import Link from 'next/link';

export function ServantProgress() {
  const { t, language } = useLanguage();

  return (
    <div className="rounded-2xl border bg-card overflow-hidden shadow-sm">
      <div className="p-6 border-b flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-foreground">{t('servant_progress.title')}</h3>
          <p className="text-xs text-muted-foreground mt-1">Monthly follow-up performance per servant</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-muted/50 text-[10px] uppercase tracking-wider text-muted-foreground font-bold">
            <tr>
              <th className="px-6 py-3 text-start">{t('servant_progress.servant')}</th>
              <th className="px-4 py-3 text-center">{t('servant_progress.assigned')}</th>
              <th className="px-4 py-3 text-center">{t('servant_progress.visited')}</th>
              <th className="px-6 py-3 text-start w-48">{t('servant_progress.progress')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {mockServants.map((servant) => {
              const progress = (servant.visitedCount / servant.assignedCount) * 100;
              return (
                <tr key={servant.id} className="group hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <AvatarInitials 
                        initials={servant.avatarInitials} 
                        color={getAvatarColor(servant.birthDate, servant.avatarColor)} 
                        size="sm" 
                      />
                      <Link 
                        href={`/admin/servants/${servant.id}`}
                        className="flex flex-col group/name"
                      >
                        <span className="text-sm font-bold text-foreground group-hover/name:text-primary transition-colors underline-offset-4 hover:underline">
                          {language === 'ar' ? servant.nameAr : servant.nameEn}
                        </span>
                      </Link>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <span className="text-sm font-semibold">{servant.assignedCount}</span>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <span className="text-sm font-semibold text-[var(--success)]">{servant.visitedCount}</span>
                  </td>
                  <td className="px-6 py-4">
                    <ProgressBar value={progress} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      
      {/* Mobile view for this component is often better as cards, but let's keep it clean as a table for now with scroll */}
    </div>
  );
}
