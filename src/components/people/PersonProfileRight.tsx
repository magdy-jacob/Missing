'use client';

import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { Person } from '@/types';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { getVisitStatus, getConfessionStatus, getPersonStatus } from '@/lib/person-utils';
import { 
  ShieldCheck, 
  Church, 
  CalendarCheck, 
  History,
  Users
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface PersonProfileRightProps {
  person: Person;
}

export function PersonProfileRight({ person }: PersonProfileRightProps) {
  const { t, language } = useLanguage();

  return (
    <div className="space-y-6">
      {/* Spiritual Status Card */}
      <div className="rounded-2xl border bg-card p-6 shadow-sm space-y-6">
        <div className="flex items-center gap-2 border-b pb-4">
          <h3 className="text-lg font-bold text-foreground">{t('profile.spiritual_info')}</h3>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {/* Confession Status */}
          <div className="flex flex-col gap-3 p-4 rounded-xl bg-primary/5 border border-primary/10">
            <div className="flex items-center gap-2 text-primary">
              <ShieldCheck size={20} />
              <span className="text-sm font-bold">{t('profile.confession_status')}</span>
            </div>
            <StatusBadge variant={getConfessionStatus(person)} className="w-fit" />
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-muted-foreground uppercase">{t('profile.confession_father')}</span>
              <span className="text-xs font-bold">{language === 'ar' ? person.confessionFatherNameAr : person.confessionFatherNameEn}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-muted-foreground uppercase">{t('profile.last_confession')}</span>
              <span className="text-xs font-medium">{person.lastConfessionDate || t('common.not_available')}</span>
            </div>
          </div>

          {/* Mass Attendance */}
          <div className="flex flex-col gap-3 p-4 rounded-xl bg-[var(--purple)]/5 border border-[var(--purple)]/10">
            <div className="flex items-center gap-2 text-[var(--purple)]">
              <Church size={20} />
              <span className="text-sm font-bold">{t('profile.friday_mass')}</span>
            </div>
            <StatusBadge variant={person.attendsFridayMass ? 'active' : 'inactive'} className="w-fit" />
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-muted-foreground uppercase">{t('profile.last_church_visit')}</span>
              <span className="text-xs font-medium">{person.lastChurchVisitDate || t('common.not_available')}</span>
            </div>
          </div>

          {/* Follow-up Status */}
          <div className="flex flex-col gap-3 p-4 rounded-xl bg-[var(--gold)]/5 border border-[var(--gold)]/10">
            <div className="flex items-center gap-2 text-[var(--gold-dark)]">
              <CalendarCheck size={20} />
              <span className="text-sm font-bold">{t('profile.last_followup')}</span>
            </div>
            <StatusBadge variant={getVisitStatus(person)} className="w-fit" />
            <div className="text-xs font-medium">{person.lastFollowupDate || t('common.not_available')}</div>
          </div>

          {/* Ministry */}
          <div className="flex flex-col gap-3 p-4 rounded-xl bg-[var(--success)]/5 border border-[var(--success)]/10">
            <div className="flex items-center gap-2 text-[var(--success)]">
              <Users size={20} />
              <span className="text-sm font-bold">{t('profile.ministry')}</span>
            </div>
            <StatusBadge variant={person.servesInMinistry ? 'active' : 'inactive'} className="w-fit" />
            <div className="text-xs font-bold">{language === 'ar' ? (person.ministryNameAr || 'N/A') : (person.ministryNameEn || 'N/A')}</div>
          </div>

          {/* Last Home Visit */}
          <div className="flex flex-col gap-3 p-4 rounded-xl bg-orange-500/5 border border-orange-500/10">
            <div className="flex items-center gap-2 text-orange-600">
              <History size={20} />
              <span className="text-sm font-bold">{t('profile.last_home_visit')}</span>
            </div>
            <div className="text-xs font-bold">{person.lastHomeVisitDate || t('common.not_available')}</div>
          </div>
        </div>

        <div className="pt-4 border-t flex items-center justify-between">
           <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{t('profile.join_date')}</span>
              <span className="text-sm font-medium">{person.joinDate}</span>
           </div>
           <div className="flex flex-col items-end">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{t('people.col.status')}</span>
              <StatusBadge variant={getPersonStatus(person)} />
           </div>
        </div>
      </div>
    </div>
  );
}
