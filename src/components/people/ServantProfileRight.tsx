'use client';

import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { Servant } from '@/types';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { 
  ShieldCheck, 
  Church, 
  CalendarCheck, 
  History,
  Users,
  CheckCircle2,
  TrendingUp
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface ServantProfileRightProps {
  servant: Servant;
}

export function ServantProfileRight({ servant }: ServantProfileRightProps) {
  const { t, language } = useLanguage();
  const completionRate = Math.round((servant.visitedCount / (servant.assignedCount || 1)) * 100);

  return (
    <div className="space-y-6">
      {/* Service & Spiritual Status Card */}
      <div className="rounded-2xl border bg-card p-6 shadow-sm space-y-6">
        <div className="flex items-center gap-2 border-b pb-4">
          <h3 className="text-lg font-bold text-foreground">{t('servant_profile.stats')}</h3>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {/* Service Progress */}
          <div className="flex flex-col gap-3 p-4 rounded-xl bg-primary/5 border border-primary/10">
            <div className="flex items-center gap-2 text-primary">
              <TrendingUp size={20} />
              <span className="text-sm font-bold">{t('servant_progress.progress')}</span>
            </div>
            <div className="flex items-end justify-between">
               <span className="text-2xl font-black">{completionRate}%</span>
               <span className="text-[10px] font-bold text-muted-foreground uppercase">{t('servant_progress.visited')}</span>
            </div>
            <div className="w-full bg-primary/10 h-2 rounded-full overflow-hidden">
               <div 
                 className="bg-primary h-full transition-all duration-500" 
                 style={{ width: `${completionRate}%` }}
               />
            </div>
            <div className="flex justify-between text-[10px] font-bold text-muted-foreground">
               <span>{servant.visitedCount} / {servant.assignedCount} {t('assignments.count')}</span>
            </div>
          </div>

          {/* Spiritual Status */}
          <div className="flex flex-col gap-3 p-4 rounded-xl bg-[var(--purple)]/5 border border-[var(--purple)]/10">
            <div className="flex items-center gap-2 text-[var(--purple)]">
              <ShieldCheck size={20} />
              <span className="text-sm font-bold">{t('profile.confession_status')}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-muted-foreground uppercase">{t('profile.confession_father')}</span>
              <span className="text-xs font-bold">{language === 'ar' ? servant.confessionFatherNameAr : servant.confessionFatherNameEn || 'N/A'}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-muted-foreground uppercase">{t('profile.last_confession')}</span>
              <span className="text-xs font-medium">{servant.lastConfessionDate || t('common.not_available')}</span>
            </div>
          </div>

          {/* Mass Attendance */}
          <div className="flex flex-col gap-3 p-4 rounded-xl bg-orange-500/5 border border-orange-500/10">
            <div className="flex items-center gap-2 text-orange-600">
              <Church size={20} />
              <span className="text-sm font-bold">{t('profile.friday_mass')}</span>
            </div>
            <StatusBadge variant={servant.attendsFridayMass ? 'active' : 'inactive'} className="w-fit" />
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-muted-foreground uppercase">{t('servants.col.last_active')}</span>
              <span className="text-xs font-medium">{servant.lastActivityDate || t('common.not_available')}</span>
            </div>
          </div>

          {/* Ministry */}
          <div className="flex flex-col gap-3 p-4 rounded-xl bg-[var(--success)]/5 border border-[var(--success)]/10">
            <div className="flex items-center gap-2 text-[var(--success)]">
              <Users size={20} />
              <span className="text-sm font-bold">{t('profile.ministry')}</span>
            </div>
            <StatusBadge variant={servant.servesInMinistry ? 'active' : 'inactive'} className="w-fit" />
            <div className="text-xs font-bold">{language === 'ar' ? (servant.ministryNameAr || 'N/A') : (servant.ministryNameEn || 'N/A')}</div>
          </div>
        </div>

        <div className="pt-4 border-t flex items-center justify-between">
           <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{t('profile.join_date')}</span>
              <span className="text-sm font-medium">{servant.joinDate}</span>
           </div>
        </div>
      </div>
    </div>
  );
}
