'use client';

import React, { use, useState } from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PersonProfileLeft } from '@/components/people/PersonProfileLeft';
import { PersonProfileRight } from '@/components/people/PersonProfileRight';
import { FamilyCard } from '@/components/people/FamilyCard';
import { FollowupTimeline } from '@/components/people/FollowupTimeline';
import { useLanguage } from '@/hooks/useLanguage';
import { mockPeople, mockFollowupNotes } from '@/lib/mock-data';
import { AvatarInitials } from '@/components/shared/AvatarInitials';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { getVisitStatus, getPersonStatus } from '@/lib/person-utils';
import { getAvatarColor } from '@/lib/date-utils';
import { ChevronLeft, Pencil, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { EditPersonModal } from '@/components/people/EditPersonModal';
import { AddFollowupModal } from '@/components/people/AddFollowupModal';

export default function PersonProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { t, language, isRTL } = useLanguage();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isFollowupModalOpen, setIsFollowupModalOpen] = useState(false);

  const person = mockPeople.find(p => p.id === id) || mockPeople[0];
  const notes = mockFollowupNotes.filter(n => n.personId === id);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Navigation & Actions */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link 
            href="/admin/people" 
            className="flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-primary transition-colors group"
          >
            <ChevronLeft size={18} className={cn("transition-transform group-hover:-translate-x-1", isRTL ? "rotate-180 group-hover:translate-x-1" : "")} />
            {t('profile.back')}
          </Link>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsEditModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--gold)] text-white text-sm font-bold shadow-lg shadow-[var(--gold)]/20 hover:scale-105 active:scale-95 transition-all"
            >
              <Pencil size={18} />
              {t('profile.edit')}
            </button>
            <button className="p-2 rounded-xl border border-danger/30 text-danger hover:bg-danger/5 transition-colors shadow-sm">
              <Trash2 size={18} />
            </button>
          </div>
        </div>

        <EditPersonModal 
          isOpen={isEditModalOpen} 
          onClose={() => setIsEditModalOpen(false)} 
          person={person}
        />

        <AddFollowupModal 
          isOpen={isFollowupModalOpen} 
          onClose={() => setIsFollowupModalOpen(false)} 
          personName={language === 'ar' ? person.nameAr : person.nameEn}
        />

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
                 color={getAvatarColor(person.birthDate)}
                 size="lg"
                 className="w-24 h-24 text-3xl shadow-xl border-4 border-background transition-colors duration-500"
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
             <FamilyCard members={person.familyMembers} />
          </div>

          {/* Right Column (2/3) */}
          <div className="lg:col-span-2 space-y-8">
             <PersonProfileRight person={person} />
             <FollowupTimeline 
               notes={notes} 
               onAddEntry={() => setIsFollowupModalOpen(true)}
             />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
