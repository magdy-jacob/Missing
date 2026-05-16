'use client';

import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { Servant } from '@/types';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  Briefcase, 
  GraduationCap, 
  Heart,
  User,
  Users,
  AlertTriangle
} from 'lucide-react';
import { calculateAge, isBirthdaySoon } from '@/lib/date-utils';
import { mockServants } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

interface ServantProfileLeftProps {
  servant: Servant;
}

export function ServantProfileLeft({ servant }: ServantProfileLeftProps) {
  const { t, language } = useLanguage();

  const infoItems = [
    { label: t('profile.phone'), value: servant?.phone, icon: Phone },
    { label: t('profile.email'), value: servant.email || t('common.not_available'), icon: Mail },
    { label: t('profile.neighborhood'), value: language === 'ar' ? servant.neighborhoodAr : servant.neighborhood, icon: MapPin },
    { label: t('profile.address'), value: language === 'ar' ? servant.addressAr : servant.address, icon: MapPin },
    { label: t('profile.birthdate'), value: servant.birthDate, icon: Calendar },
    { label: t('profile.marital_status'), value: t(`marital.${servant.maritalStatus}`), icon: Heart },
    { label: t('profile.job'), value: language === 'ar' ? servant.jobAr : servant.job, icon: Briefcase },
    { label: t('profile.education'), value: language === 'ar' ? servant.educationAr : servant.education, icon: GraduationCap },
    { label: t('profile.church'), value: language === 'ar' ? servant.churchNameAr : servant.churchNameEn, icon: User },
    { label: t('profile.transportation'), value: language === 'ar' ? servant.transportationMethodAr : servant.transportationMethodEn, icon: User },
    { label: t('profile.hobbies'), value: language === 'ar' ? servant.hobbiesAr : servant.hobbiesEn, icon: User },
    { label: t('profile.school'), value: servant.schoolNameAr, icon: GraduationCap },
    { label: t('profile.major'), value: servant.universityMajorAr, icon: GraduationCap },
    { label: t('profile.medication'), value: servant.takesRegularMedication ? (language === 'ar' ? `نعم: ${servant.medicationDetailsAr}` : 'Yes') : (language === 'ar' ? 'لا' : 'No'), icon: Briefcase },
    { label: t('profile.family_count'), value: servant.familyCount?.toString(), icon: Users },
    { label: t('profile.join_date'), value: servant.joinDate, icon: Calendar },
  ];

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm space-y-6">
      <div className="flex items-center gap-2 border-b pb-4">
        <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
          {t('profile.personal_info')}
          {isBirthdaySoon(servant.birthDate) && (
            <AlertTriangle size={18} className="text-yellow-500 animate-pulse" />
          )}
        </h3>
      </div>

      <div className="grid gap-6">
        {infoItems.map((item, index) => (
          <div key={index} className="flex items-start gap-4">
            <div className="mt-0.5 rounded-lg bg-primary/10 p-2 text-primary">
              <item.icon size={18} />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                {item.label}
              </span>
              <span className="text-sm font-medium text-foreground">
                {item.label === t('profile.phone') ? (
                  <a href={`tel:${item.value}`} className="hover:text-primary transition-colors flex items-center gap-1 group/tel">
                    {item.value}
                    <Phone size={12} className="opacity-0 group-hover/tel:opacity-100 transition-opacity" />
                  </a>
                ) : item.label === t('profile.email') && item.value !== t('common.not_available') ? (
                  <a href={`mailto:${item.value}`} className="hover:text-primary transition-colors flex items-center gap-1 group/mail">
                    {item.value}
                    <Mail size={12} className="opacity-0 group-hover/mail:opacity-100 transition-opacity" />
                  </a>
                ) :  item.value}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-4 border-t">
         <div className="flex flex-col gap-2 p-3 rounded-xl bg-muted/30">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              {t('profile.age')}
            </span>
            <p className="text-sm font-bold text-foreground">
               {calculateAge(servant.birthDate)} {t('profile.years')}
            </p>
         </div>
      </div>

      <div className="pt-2">
         <div className="flex flex-col gap-2 p-3 rounded-xl bg-muted/30">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              {t('profile.notes')}
            </span>
            <p className="text-xs text-foreground leading-relaxed italic">
               {language === 'ar' ? (servant.notesAr || 'لا توجد ملاحظات') : (servant.notes || 'No notes available')}
            </p>
         </div>
      </div>
    </div>
  );
}
