'use client';

import React, { use } from 'react';
import { ServantLayout } from '@/components/layout/ServantLayout';
import { useLanguage } from '@/hooks/useLanguage';
import { mockPeople, mockFollowupNotes, getUpcomingBirthdays, CURRENT_SERVANT_ID, getLatestVisitDate } from '@/lib/mock-data';
import { AvatarInitials } from '@/components/shared/AvatarInitials';
import { PersonFollowupForm } from '@/components/servant/PersonFollowupForm';
import { FollowupNoteCard } from '@/components/servant/FollowupNoteCard';
import { 
  ArrowLeft, 
  Cake, 
  Phone, 
  MapPin, 
  Users, 
  Calendar, 
  CheckCircle2, 
  AlertTriangle,
  History,
  Briefcase,
  GraduationCap,
  Home
} from 'lucide-react';
import { calculateAge, isBirthdaySoon } from '@/lib/date-utils';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { WhatsAppButton } from '@/components/shared/WhatsAppButton';

export default function PersonFollowupPage({ params }: { params: Promise<{ personId: string }> }) {
  const { personId } = use(params);
  const { t, language, isRTL } = useLanguage();
  
  const person = mockPeople.find(p => p.id === personId);
  const birthdays = getUpcomingBirthdays(CURRENT_SERVANT_ID, 14);
  const birthdayAlert = birthdays.find(b => b.personId === personId);
  const history = mockFollowupNotes
    .filter(n => n.personId === personId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  if (!person) {
    return (
      <ServantLayout>
        <div className="py-20 text-center">
          <h1 className="text-2xl font-bold">Person not found</h1>
          <Link href="/servant/assignments" className="text-primary hover:underline mt-4 inline-block">
            Back to assignments
          </Link>
        </div>
      </ServantLayout>
    );
  }

  // Calculate confession status color
  const lastConf = person.lastConfessionDate ? new Date(person.lastConfessionDate) : null;
  const daysSinceConf = lastConf ? Math.floor((new Date().getTime() - lastConf.getTime()) / (1000 * 60 * 60 * 24)) : 999;
  
  const confColor = daysSinceConf < 30 ? 'text-green-500' : daysSinceConf < 90 ? 'text-yellow-500' : 'text-red-500';

  return (
    <ServantLayout>
      <div className="space-y-8 pb-12">
        {/* Back Button & Dynamic Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <Link 
              href="/servant/assignments"
              className="p-3 bg-secondary/50 rounded-2xl hover:bg-primary/10 hover:text-primary transition-all shadow-sm shrink-0"
            >
              {isRTL ? <ArrowLeft className="rotate-180" /> : <ArrowLeft />}
            </Link>
            <div className="min-w-0">
               <h1 className="text-3xl font-black text-foreground tracking-tight truncate">
                 {language === 'ar' ? person.nameAr : person.nameEn}
               </h1>
            </div>
          </div>
        </div>

        {/* Birthday Banner */}
        {birthdayAlert && (
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-gold p-6 rounded-[2rem] flex items-center justify-center gap-4 text-gold-foreground font-black shadow-xl shadow-gold/20 overflow-hidden relative group"
          >
            <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-1000" />
            <Cake size={32} className="relative z-10" />
            <span className="text-xl relative z-10">
              {t('servant.followup.birthday_banner').replace('{days}', birthdayAlert.daysRemaining.toString())}
            </span>
          </motion.div>
        )}

        <div className="grid gap-8 lg:grid-cols-3">
          {/* LEFT: Follow-up Tools & History */}
          <div className="lg:col-span-2 space-y-8">
            {/* Action Form */}
            <PersonFollowupForm personId={person.id} onSuccess={() => {}} />

            {/* History Section */}
            <div className="bg-card border border-border/50 rounded-[2.5rem] p-8 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                    <History size={24} />
                  </div>
                  <h2 className="text-2xl font-black text-foreground">
                    {t('servant.followup.history')}
                  </h2>
                </div>
                <div className="text-xs font-bold text-muted-foreground bg-secondary/50 px-3 py-1.5 rounded-xl">
                  {history.length} {t('nav.followup')}
                </div>
              </div>

              <div className="relative">
                {history.length > 0 ? (
                  <div className="space-y-4">
                    {history.map((note, idx) => (
                      <FollowupNoteCard key={note.id} note={note} index={idx} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16 space-y-4 bg-secondary/20 rounded-3xl border-2 border-dashed border-border/50">
                    <History size={48} className="mx-auto text-muted-foreground/30" />
                    <p className="text-muted-foreground font-medium italic">
                      {t('activity.empty')}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: Detailed Info Panel */}
          <div className="space-y-8">
            <div className="bg-card border border-border/50 rounded-[2.5rem] p-8 shadow-sm space-y-8 lg:sticky lg:top-24">
              {/* Profile Card Header */}
              <div className="flex flex-col items-center text-center space-y-5 pb-8 border-b border-border/50">
                <div className="relative group">
                  <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all" />
                  <AvatarInitials 
                    name={language === 'ar' ? person.nameAr : person.nameEn}
                    size="xl"
                    color="#C9A84C"
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-foreground tracking-tight flex items-center justify-center gap-2">
                    {language === 'ar' ? person.nameAr : person.nameEn}
                    {isBirthdaySoon(person.birthDate) && (
                      <AlertTriangle size={24} className="text-yellow-500 animate-bounce" />
                    )}
                  </h3>
                  <div className="flex items-center justify-center gap-2 text-sm font-bold text-muted-foreground">
                    <Briefcase size={14} className="text-primary/60" />
                    <p>
                      {calculateAge(person.birthDate)} {t('profile.years')} • {language === 'ar' ? person.jobAr : person.job}
                    </p>
                  </div>
                </div>
              </div>

              {/* Info Sections */}
              <div className="space-y-6">
                {/* 1. Personal Details */}
                <div className="space-y-3">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/60 px-1">
                    {t('modal.step1')}
                  </h4>
                  <div className="grid gap-3">
                    <InfoRow icon={Calendar} label={t('profile.birthdate')} value={new Date(person.birthDate).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US')} />
                    <InfoRow 
                      icon={Home} 
                      label={language === 'ar' ? 'آخر زيارة منزلية' : 'Last Home Visit'} 
                      value={getLatestVisitDate(person.id) 
                        ? new Date(getLatestVisitDate(person.id)!).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })
                        : (language === 'ar' ? 'لا يوجد' : 'None')} 
                    />
                    <InfoRow icon={Users} label={t('profile.marital_status')} value={t(`marital.${person.maritalStatus}`)} />
                    <InfoRow icon={GraduationCap} label={t('profile.education')} value={language === 'ar' ? person.educationAr : person.education} />
                  </div>
                </div>

                {/* 2. Contact & Location */}
                <div className="space-y-3">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/60 px-1">
                    {t('profile.address')}
                  </h4>
                  <div className="grid gap-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex flex-col gap-2">
                        <a href={`tel:${person.phone}`} className="flex flex-col gap-1 p-4 bg-secondary/30 rounded-2xl transition-all hover:bg-primary/5 group/phone">
                          <div className="flex items-center gap-2 text-primary">
                            <Phone size={14} />
                            <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Mobile</span>
                          </div>
                          <span className="text-sm font-black truncate">{person.phone}</span>
                        </a>
                        <WhatsAppButton phone={person.phone} showText className="w-full h-8" />
                      </div>
                      {person.altPhone && (
                        <div className="flex flex-col gap-2">
                          <a href={`tel:${person.altPhone}`} className="flex flex-col gap-1 p-4 bg-secondary/30 rounded-2xl transition-all hover:bg-primary/5 group/phone">
                            <div className="flex items-center gap-2 text-primary">
                              <Phone size={14} />
                              <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Alt</span>
                            </div>
                            <span className="text-sm font-black truncate">{person.altPhone}</span>
                          </a>
                          <WhatsAppButton phone={person.altPhone} showText className="w-full h-8" />
                        </div>
                      )}
                    </div>

                    {person.email && (
                      <div className="p-4 bg-secondary/30 rounded-2xl flex items-center gap-3">
                        <Users size={18} className="text-primary" />
                        <span className="text-sm font-bold truncate">{person.email}</span>
                      </div>
                    )}

                    <div className="p-4 bg-secondary/30 rounded-2xl flex gap-3 items-start">
                      <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <p className="text-sm font-bold leading-tight">{language === 'ar' ? person.addressAr : person.address}</p>
                        <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">{language === 'ar' ? person.neighborhoodAr : person.neighborhood}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. Spiritual Life */}
                <div className="space-y-3">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/60 px-1">
                    {t('modal.step2')}
                  </h4>
                  <div className="grid gap-3 bg-secondary/20 p-4 rounded-2xl border border-border/50">
                    <div className="flex justify-between items-center py-1">
                      <span className="text-sm font-bold text-muted-foreground">{t('profile.confession_father')}</span>
                      <span className="text-sm font-black text-foreground">{person.confessionFatherNameAr || t('common.not_available')}</span>
                    </div>
                    <div className="flex justify-between items-center py-1 border-t border-border/10 mt-1 pt-1">
                      <span className="text-sm font-bold text-muted-foreground">{t('profile.last_confession')}</span>
                      <span className={cn("text-sm font-black", confColor)}>
                        {person.lastConfessionDate 
                          ? new Date(person.lastConfessionDate).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US')
                          : t('status.not_confessing')}
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-1 border-t border-border/10 mt-1 pt-1">
                      <span className="text-sm font-bold text-muted-foreground">{t('profile.friday_mass')}</span>
                      <span className={cn("text-sm font-black", person.attendsFridayMass ? "text-green-500" : "text-red-500")}>
                        {person.attendsFridayMass ? t('status.yes') : t('status.no')}
                      </span>
                    </div>
                    {person.lastChurchVisitDate && (
                      <div className="flex justify-between items-center py-1 border-t border-border/10 mt-1 pt-1">
                        <span className="text-sm font-bold text-muted-foreground">{t('profile.last_church_visit')}</span>
                        <span className="text-sm font-black text-foreground">
                          {new Date(person.lastChurchVisitDate).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US')}
                        </span>
                      </div>
                    )}
                    {person.servesInMinistry && (
                      <div className="flex justify-between items-center py-1 border-t border-border/10 mt-1 pt-1">
                        <span className="text-sm font-bold text-muted-foreground">{t('profile.ministry')}</span>
                        <span className="text-sm font-black text-primary">{person.ministryNameAr}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* 5. Notes */}
                {person.notesAr && (
                  <div className="space-y-3">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/60 px-1">
                      {t('profile.notes')}
                    </h4>
                    <div className="p-4 bg-primary/5 border border-primary/10 rounded-2xl">
                      <p className="text-sm text-foreground font-medium leading-relaxed italic">
                        "{person.notesAr}"
                      </p>
                    </div>
                  </div>
                )}
                {/* 4. Family */}
                <div className="space-y-3">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/60 px-1">
                    {t('profile.family')}
                  </h4>
                  <div className="space-y-2">
                    {person.familyMembers.length > 0 ? (
                      person.familyMembers.map((member) => (
                        <div key={member.id} className="flex items-center justify-between p-3 bg-secondary/10 rounded-xl hover:bg-secondary/30 transition-all group">
                          <div className="flex items-center gap-3">
                             <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                             <span className="text-sm font-bold">{language === 'ar' ? member.nameAr : member.nameEn}</span>
                          </div>
                          <span className="text-[10px] font-black uppercase tracking-wider text-muted-foreground opacity-60 group-hover:opacity-100 transition-opacity">
                            {language === 'ar' ? member.relationAr : member.relation}
                          </span>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-muted-foreground italic px-1">No family members listed</p>
                    )}
                  </div>
                </div>

                {/* 6. System Info */}
                <div className="pt-4 border-t border-border/50">
                   <div className="flex justify-between items-center text-[10px] font-black text-muted-foreground/40 uppercase tracking-widest">
                      <span>{t('profile.join_date')}</span>
                      <span>{new Date(person.joinDate).getFullYear()}</span>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ServantLayout>
  );
}

function InfoRow({ icon: Icon, label, value }: { icon: any, label: string, value: string }) {
  return (
    <div className="flex items-center gap-3 p-4 bg-secondary/30 rounded-2xl">
      <div className="p-2 bg-background rounded-xl shadow-sm text-muted-foreground border border-border/50">
        <Icon size={14} />
      </div>
      <div className="flex flex-col">
        <span className="text-[9px] uppercase font-black tracking-[0.1em] text-muted-foreground/60">{label}</span>
        <span className="text-sm font-bold text-foreground">{value}</span>
      </div>
    </div>
  );
}
