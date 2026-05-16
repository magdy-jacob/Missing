'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { PersonProfileLeft } from '@/components/people/PersonProfileLeft';
import { PersonProfileRight } from '@/components/people/PersonProfileRight';
import { FamilyCard } from '@/components/people/FamilyCard';
import { FollowupTimeline } from '@/components/people/FollowupTimeline';
import { useLanguage } from '@/hooks/useLanguage';
import { mockPeople, mockFollowupNotes } from '@/lib/mock-data';
import { AvatarInitials } from '@/components/shared/AvatarInitials';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { getVisitStatus, getPersonStatus } from '@/lib/person-utils';
import { ChevronLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export default function PriestPersonProfilePage({ params }: { params: Promise<{ personId: string }> }) {
  const { personId } = use(params);
  const { t, language, isRTL } = useLanguage();

  const person = mockPeople.find(p => p.id === personId);
  
  if (!person) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Person not found</h2>
        <Link href="/priest/people" className="text-primary hover:underline">Back to People List</Link>
      </div>
    );
  }

  const notes = mockFollowupNotes.filter(n => n.personId === personId);

  return (
    <div className="space-y-6">
      {/* Navigation */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link 
          href="/priest/people" 
          className="flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors group w-fit"
        >
          <ChevronLeft size={18} className={cn("transition-transform group-hover:-translate-x-1", isRTL ? "rotate-180 group-hover:translate-x-1" : "")} />
          {t('profile.back')}
        </Link>
      </div>

      {/* Hero Header Card */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border bg-card p-8 shadow-md"
      >
        {/* Background Decorative Element */}
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -left-16 -bottom-16 h-64 w-64 rounded-full bg-[var(--purple)]/5 blur-3xl" />

        <div className="relative flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-start">
          <div className="relative">
             <AvatarInitials 
               initials={language === 'ar' ? person.nameAr[0] : person.nameEn[0]} 
               color={person.gender === 'male' ? 'var(--purple)' : 'var(--crimson)'}
               size="lg"
               className="w-24 h-24 text-3xl shadow-xl border-4 border-background"
             />
              <div className="absolute -bottom-1 -right-1 ring-4 ring-background rounded-full">
                 <StatusBadge variant={getPersonStatus(person)} />
              </div>
          </div>

          <div className="flex-1 space-y-2">
             <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                 <h1 className="text-3xl font-bold text-foreground">
                  {language === 'ar' ? person.nameAr : person.nameEn}
                </h1>
                <StatusBadge variant={getVisitStatus(person)} className="w-fit mx-auto md:mx-0" />
             </div>
             
             <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-muted-foreground font-medium">
                <span className="flex items-center gap-1">
                   {person.age} {t('profile.years')}
                </span>
                <span className="w-1 h-1 rounded-full bg-border" />
                <span>{language === 'ar' ? person.jobAr : person.job}</span>
                <span className="w-1 h-1 rounded-full bg-border" />
                <span>{language === 'ar' ? person.neighborhoodAr : person.neighborhood}</span>
             </div>

             <div className="pt-4 flex flex-wrap justify-center md:justify-start gap-3">
                <div className="px-3 py-1.5 rounded-lg bg-muted text-xs font-bold text-muted-foreground border">
                   ID: #{person.id.toUpperCase()}
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-primary/10 text-xs font-bold text-primary border border-primary/20">
                   Joined: {person.joinDate}
                </div>
             </div>
          </div>
        </div>
      </motion.div>

      {/* Profile Grid */}
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left Column (1/3) */}
        <div className="space-y-8">
           <PersonProfileLeft person={person} />
           <FamilyCard members={person.familyMembers} readOnly={true} />
        </div>

        {/* Right Column (2/3) */}
        <div className="lg:col-span-2 space-y-8">
           <PersonProfileRight person={person} />
           <FollowupTimeline 
             notes={notes} 
           />
        </div>
      </div>
    </div>
  );
}
