'use client';

import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { Person } from '@/types';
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
import { WhatsAppButton } from '@/components/shared/WhatsAppButton';
import { calculateAge, isBirthdaySoon } from '@/lib/date-utils';
import { getLatestHomeVisitDate, getLatestConfessionDate, mockServants } from '@/lib/mock-data';
import { Home, UserCheck } from 'lucide-react';

interface PersonProfileLeftProps {
  person: Person;
}
export function PersonProfileLeft({ person }: PersonProfileLeftProps) {
  const { t, language } = useLanguage();
  const isPriest = typeof window !== 'undefined' && window.location.pathname.includes('/priest');

  const infoItems = [
    { label: t('profile.phone'), value: person.phone, icon: Phone },
    { label: t('profile.email'), value: person.email || t('common.not_available'), icon: Mail },
    { label: t('profile.neighborhood'), value: language === 'ar' ? person.neighborhoodAr : person.neighborhood, icon: MapPin },
    { label: t('profile.address'), value: language === 'ar' ? person.addressAr : person.address, icon: MapPin },
    { label: t('profile.birthdate'), value: person.birthDate, icon: Calendar },
    { label: t('profile.marital_status'), value: t(`marital.${person.maritalStatus}`), icon: Heart },
    { 
      label: language === 'ar' ? 'آخر زيارة منزلية' : 'Last Home Visit', 
      value: getLatestHomeVisitDate(person.id) 
        ? new Date(getLatestHomeVisitDate(person.id)!).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })
        : (language === 'ar' ? 'لم يتم الزيارة' : 'Never Visited'), 
      icon: Home 
    },
    { 
      label: t('profile.last_confession'), 
      value: getLatestConfessionDate(person.id) 
        ? new Date(getLatestConfessionDate(person.id)!).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })
        : (language === 'ar' ? 'لم يتم الاعتراف' : 'Not Confessing'), 
      icon: UserCheck 
    },
    { label: t('profile.job'), value: language === 'ar' ? person.jobAr : person.job, icon: Briefcase },
    { label: t('profile.education'), value: language === 'ar' ? person.educationAr : person.education, icon: GraduationCap },
    { label: t('profile.servant'), value: language === 'ar' ? person.servantNameAr : person.servantNameEn, icon: User },
    { label: t('profile.church'), value: language === 'ar' ? person.churchNameAr : person.churchNameEn, icon: User },
    { label: t('profile.transportation'), value: language === 'ar' ? person.transportationMethodAr : person.transportationMethodEn, icon: User },
    { label: t('profile.hobbies'), value: language === 'ar' ? person.hobbiesAr : person.hobbiesEn, icon: User },
    { label: t('profile.school'), value: person.schoolNameAr, icon: GraduationCap },
    { label: t('profile.major'), value: person.universityMajorAr, icon: GraduationCap },
    { label: t('profile.medication'), value: person.takesRegularMedication ? (language === 'ar' ? `نعم: ${person.medicationDetailsAr}` : 'Yes') : (language === 'ar' ? 'لا' : 'No'), icon: Briefcase },
    { label: t('profile.family_count'), value: person.familyCount?.toString(), icon: Users },
    { label: t('profile.parental_relationship'), value: person.parentalRelationshipAr, icon: Heart },
  ];

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm space-y-6">
      <div className="flex items-center gap-2 border-b pb-4">
        <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
          {t('profile.personal_info')}
          {isBirthdaySoon(person.birthDate) && (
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
                  <div className="flex flex-col gap-2">
                    <a href={`tel:${item.value}`} className="hover:text-primary transition-colors flex items-center gap-1 group/tel w-fit">
                      {item.value}
                      <Phone size={12} className="opacity-0 group-hover/tel:opacity-100 transition-opacity" />
                    </a>
                    <WhatsAppButton phone={item.value as string} showText className="w-fit" />
                  </div>
                ) : item.label === t('profile.email') && item.value !== t('common.not_available') ? (
                  <a href={`mailto:${item.value}`} className="hover:text-primary transition-colors flex items-center gap-1 group/mail">
                    {item.value}
                    <Mail size={12} className="opacity-0 group-hover/mail:opacity-100 transition-opacity" />
                  </a>
                ) : item.label === t('profile.servant') ? (
                  <div className="flex flex-col gap-1">
                    <select 
                      className="text-sm font-bold text-foreground bg-transparent border-none p-0 focus:ring-0 cursor-pointer hover:text-primary transition-colors appearance-none disabled:cursor-default disabled:hover:text-foreground"
                      defaultValue={person.servantId}
                      disabled={isPriest}
                    >
                      {mockServants.map(s => (
                        <option key={s.id} value={s.id}>
                          {language === 'ar' ? s.nameAr : s.nameEn}
                        </option>
                      ))}
                    </select>
                    {!isPriest && (
                      <span className="text-[9px] text-primary font-bold uppercase tracking-tighter">
                         {t('forms.change_servant')}
                      </span>
                    )}
                  </div>
                ) : item.value}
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
               {calculateAge(person.birthDate)} {t('profile.years')}
            </p>
         </div>
      </div>

      <div className="pt-2">
         <div className="flex flex-col gap-2 p-3 rounded-xl bg-muted/30">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              {t('profile.notes')}
            </span>
            <p className="text-xs text-foreground leading-relaxed italic">
               {language === 'ar' ? (person.notesAr || 'لا توجد ملاحظات') : (person.notes || 'No notes available')}
            </p>
         </div>
      </div>
    </div>
  );
}
