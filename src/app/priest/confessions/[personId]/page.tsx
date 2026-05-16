'use client';

import React, { use, useState } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { mockPeople, mockFollowupNotes, getLatestHomeVisitDate, getLatestConfessionDate, mockPriest } from '@/lib/mock-data';
import { AvatarInitials } from '@/components/shared/AvatarInitials';
import { FollowupNoteCard } from '@/components/servant/FollowupNoteCard';
import { 
  ArrowLeft, 
  Phone, 
  MapPin, 
  Users, 
  Calendar, 
  AlertTriangle,
  History,
  Briefcase,
  GraduationCap,
  Home,
  UserCheck,
  Send,
  MessageSquare
} from 'lucide-react';
import { calculateAge, isBirthdaySoon } from '@/lib/date-utils';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { WhatsAppButton } from '@/components/shared/WhatsAppButton';
import { showAlert } from '@/lib/alerts';

export default function PriestPersonConfessionPage({ params }: { params: Promise<{ personId: string }> }) {
  const { personId } = use(params);
  const { t, language, isRTL } = useLanguage();
  
  const person = mockPeople.find(p => p.id === personId);
  
  // Filter history to ONLY show confession/sacrament notes
  // These notes are theoretically private to priests
  const history = mockFollowupNotes
    .filter(n => n.personId === personId && (n.type === 'confession' || n.type === 'sacrament'))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  if (!person) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-bold">Person not found</h1>
        <Link href="/priest/assignments" className="text-primary hover:underline mt-4 inline-block">
          Back to assignments
        </Link>
      </div>
    );
  }

  // Calculate last confession date from notes using global helper
  const latestConfDate = getLatestConfessionDate(person.id);
  
  const lastConf = latestConfDate ? new Date(latestConfDate) : null;
  const daysSinceConf = lastConf ? Math.floor((new Date().getTime() - lastConf.getTime()) / (1000 * 60 * 60 * 24)) : 999;
  
  const confColor = daysSinceConf < 30 ? 'text-green-500' : daysSinceConf < 90 ? 'text-yellow-500' : 'text-red-500';


  return (
    <div className="space-y-8 pb-12">
      {/* Back Button & Dynamic Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <Link 
            href="/priest/assignments"
            className="p-3 bg-secondary/50 rounded-2xl hover:bg-primary/10 hover:text-primary transition-all shadow-sm shrink-0"
          >
            {isRTL ? <ArrowLeft className="rotate-180" /> : <ArrowLeft />}
          </Link>
          <div className="min-w-0">
             <h1 className="text-3xl font-black text-foreground tracking-tight truncate">
               {language === 'ar' ? `جلسة اعتراف: ${person.nameAr}` : `Confession: ${person.nameEn}`}
             </h1>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* LEFT: Confession Tools & History */}
        <div className="lg:col-span-2 space-y-8">
          {/* Simplified Confession Form */}
          <ConfessionForm personId={person.id} />

          {/* History Section */}
          <div className="bg-card border border-border/50 rounded-[2.5rem] p-8 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                  <UserCheck size={24} />
                </div>
                <h2 className="text-2xl font-black text-foreground">
                  {language === 'ar' ? 'سجل الاعترافات والإرشاد' : 'Confession & Guidance Log'}
                </h2>
              </div>
              <div className="text-xs font-bold text-muted-foreground bg-secondary/50 px-3 py-1.5 rounded-xl">
                {history.length} {language === 'ar' ? 'جلسة' : 'Sessions'}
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
                    {language === 'ar' ? 'لا يوجد سجل اعترافات حتى الآن' : 'No confession history yet'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT: Detailed Info Panel */}
        <div className="space-y-8">
          <div className="bg-card border border-border/50 rounded-[2.5rem] p-8 shadow-sm space-y-8 lg:sticky lg:top-24 max-h-[calc(100vh-8rem)] overflow-y-auto custom-scrollbar">
            {/* Profile Card Header */}
            <div className="flex flex-col items-center text-center space-y-5 pb-8 border-b border-border/50">
              <div className="relative group">
                <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all" />
                <AvatarInitials 
                  initials={language === 'ar' ? person.nameAr[0] : person.nameEn[0]}
                  size="xl"
                  color="#4A235A"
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
                    value={getLatestHomeVisitDate(person.id) 
                      ? new Date(getLatestHomeVisitDate(person.id)!).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US') 
                      : (language === 'ar' ? 'لم يتم الزيارة' : 'Never Visited')} 
                  />
                  <InfoRow icon={Users} label={t('profile.marital_status')} value={t(`marital.${person.maritalStatus}`)} />
                  <InfoRow icon={Briefcase} label={t('profile.job')} value={language === 'ar' ? person.jobAr : person.job} />
                  <InfoRow icon={GraduationCap} label={t('profile.education')} value={language === 'ar' ? person.educationAr : person.education} />
                </div>
              </div>

              {/* 2. Family Members */}
              {person.familyMembers && person.familyMembers.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/60 px-1">
                    {language === 'ar' ? 'أفراد العائلة' : 'Family Members'}
                  </h4>
                  <div className="grid gap-2">
                    {person.familyMembers.map((member, i) => {
                      const memberPerson = mockPeople.find(p => p.id === member.personId);
                      return (
                        <Link 
                          key={i}
                          href={`/priest/people/${member.personId}`}
                          className="flex items-center justify-between p-3 rounded-xl bg-secondary/30 hover:bg-primary/5 transition-all group/member"
                        >
                          <div className="flex items-center gap-3">
                            <AvatarInitials 
                              initials={memberPerson ? (language === 'ar' ? memberPerson.nameAr[0] : memberPerson.nameEn[0]) : '?'}
                              size="sm"
                              color={memberPerson?.gender === 'male' ? '#4A235A' : '#8B1A1A'}
                            />
                            <div className="flex flex-col">
                              <span className="text-xs font-bold group-hover/member:text-primary transition-colors">
                                {memberPerson ? (language === 'ar' ? memberPerson.nameAr : memberPerson.nameEn) : 'Unknown'}
                              </span>
                              <span className="text-[9px] text-muted-foreground font-black uppercase tracking-wider">
                                {language === 'ar' ? member.relationAr : member.relation}
                              </span>
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 3. Contact & Location */}
              <div className="space-y-3">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/60 px-1">
                  {t('profile.address')}
                </h4>
                <div className="grid gap-3">
                  <div className="grid grid-cols-1 gap-3">
                    <div className="flex flex-col gap-2">
                      <a href={`tel:${person.phone}`} className="flex flex-col gap-1 p-4 bg-secondary/30 rounded-2xl transition-all hover:bg-primary/5 group/phone">
                        <div className="flex items-center gap-2 text-primary">
                          <Phone size={14} />
                          <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Mobile</span>
                        </div>
                        <span className="text-sm font-black truncate tabular-nums">{person.phone}</span>
                      </a>
                      <WhatsAppButton phone={person.phone} showText className="w-full h-8 text-[10px]" />
                    </div>
                  </div>

                  <div className="p-4 bg-secondary/30 rounded-2xl flex gap-3 items-start">
                    <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="text-sm font-bold leading-tight">{language === 'ar' ? person.addressAr : person.address}</p>
                      <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">{language === 'ar' ? person.neighborhoodAr : person.neighborhood}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 4. Spiritual Life */}
              <div className="space-y-3">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/60 px-1">
                  {t('modal.step2')}
                </h4>
                <div className="grid gap-3 bg-secondary/20 p-4 rounded-2xl border border-border/50">
                  <SpiritualRow label={t('profile.confession_father')} value={person.confessionFatherNameAr || t('common.not_available')} />
                  <SpiritualRow 
                    label={t('profile.last_confession')} 
                    value={latestConfDate 
                      ? new Date(latestConfDate).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US')
                      : (language === 'ar' ? 'لم يتم الاعتراف' : 'Not Confessing')}
                    valueClass={confColor}
                  />
                  <SpiritualRow 
                    label={language === 'ar' ? 'قداس الجمعة' : 'Friday Mass'} 
                    value={person.attendsFridayMass ? (language === 'ar' ? 'منتظم' : 'Regular') : (language === 'ar' ? 'غير منتظم' : 'Irregular')}
                    valueClass={person.attendsFridayMass ? 'text-green-500' : 'text-yellow-500'}
                  />
                  <SpiritualRow label={language === 'ar' ? 'آخر حضور للكنيسة' : 'Last Church Visit'} value={person.lastChurchVisitDate ? new Date(person.lastChurchVisitDate).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US') : '-'} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ConfessionForm({ personId }: { personId: string }) {
  const { language, t } = useLanguage();
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notes.trim()) return;

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      showAlert(
        language === 'ar' ? 'تم التسجيل!' : 'Recorded!',
        language === 'ar' ? 'تم تسجيل جلسة الاعتراف بنجاح' : 'Confession session recorded successfully',
        'success',
        language
      );
      setNotes('');
      setIsSubmitting(false);
    }, 800);
  };

  return (
    <div className="bg-card border border-border/50 rounded-[2.5rem] p-8 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-primary/10 rounded-2xl text-primary">
          <MessageSquare size={24} />
        </div>
        <h2 className="text-2xl font-black text-foreground">
          {language === 'ar' ? 'تسجيل جلسة اعتراف جديدة' : 'New Confession Session'}
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-muted-foreground/60 px-1">
              {language === 'ar' ? 'التاريخ' : 'Date'}
            </label>
            <input 
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full h-14 bg-secondary/30 border-2 border-transparent focus:border-primary/20 rounded-2xl px-6 outline-none transition-all font-bold"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-widest text-muted-foreground/60 px-1">
            {language === 'ar' ? 'ملاحظات الإرشاد والاعتراف' : 'Guidance & Confession Notes'}
          </label>
          <textarea 
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={language === 'ar' ? 'اكتب ملاحظاتك الروحية هنا...' : 'Write your spiritual notes here...'}
            className="w-full h-40 bg-secondary/30 border-2 border-transparent focus:border-primary/20 rounded-2xl px-6 py-4 outline-none transition-all font-medium resize-none"
            required
          />
        </div>

        <button 
          type="submit"
          disabled={isSubmitting || !notes.trim()}
          className="w-full h-14 bg-primary text-primary-foreground rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-primary/20 disabled:opacity-50 disabled:hover:scale-100"
        >
          {isSubmitting ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              {language === 'ar' ? 'تسجيل الجلسة' : 'Record Session'}
              <Send size={20} />
            </>
          )}
        </button>
      </form>
    </div>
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

function SpiritualRow({ label, value, valueClass }: { label: string, value: string, valueClass?: string }) {
  return (
    <div className="flex justify-between items-center py-1.5 border-b border-border/10 last:border-0">
      <span className="text-xs font-bold text-muted-foreground">{label}</span>
      <span className={cn("text-xs font-black text-foreground", valueClass)}>{value}</span>
    </div>
  );
}
