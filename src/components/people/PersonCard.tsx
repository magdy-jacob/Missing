'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, MapPin, User, ChevronRight, AlertTriangle } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { Person } from '@/types';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { AvatarInitials } from '@/components/shared/AvatarInitials';
import { getVisitStatus } from '@/lib/person-utils';
import { calculateAge, isBirthdaySoon, getAvatarColor } from '@/lib/date-utils';
import { cn } from '@/lib/utils';
import { WhatsAppButton } from '@/components/shared/WhatsAppButton';
import { getLatestHomeVisitDate } from '@/lib/mock-data';
import { Home } from 'lucide-react';

interface PersonCardProps {
  person: Person;
}

export function PersonCard({ person }: PersonCardProps) {
  const { t, language, isRTL } = useLanguage();

  return (
    <Link 
      href={`/admin/people/${person.id}`}
      className="block p-4 rounded-2xl border bg-card shadow-sm active:scale-[0.98] transition-all hover:border-primary/30"
    >
      <div className="flex items-center gap-4">
        <AvatarInitials 
          initials={language === 'ar' ? person.nameAr[0] : person.nameEn[0]} 
          color={getAvatarColor(person.birthDate)}
          size="md"
        />
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-sm font-bold text-foreground truncate flex items-center gap-1.5">
              {language === 'ar' ? person.nameAr : person.nameEn}
              {isBirthdaySoon(person.birthDate) && (
                <AlertTriangle size={14} className="text-yellow-500 fill-yellow-500/10" />
              )}
            </h4>
          </div>
          <p className="text-[10px] text-muted-foreground mt-0.5">
            {calculateAge(person.birthDate)} {t('profile.years')} • {language === 'ar' ? person.jobAr : person.job}
          </p>
        </div>
        
        <ChevronRight size={18} className={cn("text-muted-foreground", isRTL ? "rotate-180" : "")} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 border-t pt-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
            <Phone size={12} className="text-primary/60" />
            <span className="truncate">{person.phone}</span>
          </div>
          <WhatsAppButton phone={person.phone} className="h-7 text-[8px] px-2" />
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
          <MapPin size={12} className="text-primary/60" />
          <span className="truncate">{language === 'ar' ? person.neighborhoodAr : person.neighborhood}</span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground col-span-2 mt-1">
          <User size={12} className="text-primary/60" />
          <span className="truncate">Servant: {language === 'ar' ? person.servantNameAr : person.servantNameEn}</span>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between">
         <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-wider text-muted-foreground font-bold">{language === 'ar' ? 'آخر زيارة منزلية' : 'Last Home Visit'}</span>
            <div className="flex items-center gap-1 text-xs font-bold text-foreground">
               <Home size={10} className="text-primary" />
               {getLatestHomeVisitDate(person.id) || '-'}
            </div>
         </div>
         <StatusBadge variant={getVisitStatus(person)} />
      </div>
    </Link>
  );
}
