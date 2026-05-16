'use client';

import React, { use, useState } from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useLanguage } from '@/hooks/useLanguage';
import { mockServants, mockPeople, mockFollowupNotes } from '@/lib/mock-data';
import { AvatarInitials } from '@/components/shared/AvatarInitials';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { 
  ChevronLeft, 
  Phone, 
  Mail, 
  Users, 
  Clock, 
  CheckCircle2, 
  FileText,
  Calendar,
  ChevronRight,
  ArrowRight,
  Edit2,
  History,
  TrendingUp,
  MessageSquare,
  AlertTriangle
} from 'lucide-react';
import { isBirthdaySoon } from '@/lib/date-utils';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { ServantProfileLeft } from '@/components/people/ServantProfileLeft';
import { ServantProfileRight } from '@/components/people/ServantProfileRight';
import { FamilyCard } from '@/components/people/FamilyCard';
import { FollowupTimeline } from '@/components/people/FollowupTimeline';
import { WhatsAppButton } from '@/components/shared/WhatsAppButton';
import { EditServantModal } from '@/components/servants/EditServantModal';
import { AssignPeopleModal } from '@/components/servants/AssignPeopleModal';
import { AddServantFollowupModal } from '@/components/servants/AddServantFollowupModal';

export default function ServantProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { t, language, isRTL } = useLanguage();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [isFollowupModalOpen, setIsFollowupModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'assigned' | 'activity'>('assigned');

  const servant = mockServants.find(s => s.id === id);
  
  if (!servant) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Servant not found</h2>
          <Link href="/admin/servants" className="text-primary hover:underline">Back to Servants List</Link>
        </div>
      </DashboardLayout>
    );
  }

  // Filter people assigned to this servant
  const assignedPeople = mockPeople.filter(p => p.servantId === id);
  
  // Filter notes written BY this servant (their activity)
  const activityNotes = mockFollowupNotes.filter(n => n.servantId === id);

  // Filter notes ABOUT this servant (follow-ups on them)
  const followupNotesAboutServant = mockFollowupNotes.filter(n => n.personId === id);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Navigation */}
        <Link 
          href="/admin/servants" 
          className="flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-primary transition-colors group w-fit"
        >
          <ChevronLeft size={18} className={cn("transition-transform group-hover:-translate-x-1", isRTL ? "rotate-180 group-hover:translate-x-1" : "")} />
          {t('profile.back')}
        </Link>

        {/* Hero Header Card */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl border bg-card p-8 shadow-md"
        >
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
          
          <div className="relative flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-start">
            <div className="relative">
               <AvatarInitials 
                 initials={servant.avatarInitials} 
                 color={servant.avatarColor}
                 size="lg"
                 className="w-24 h-24 text-3xl shadow-xl border-4 border-background"
               />
            </div>

            <div className="flex-1 space-y-4">
                <div className="flex items-center gap-4 justify-center md:justify-start">
                  <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
                    {language === 'ar' ? servant.nameAr : servant.nameEn}
                    {isBirthdaySoon(servant.birthDate) && (
                      <AlertTriangle size={24} className="text-yellow-500 fill-yellow-500/10" />
                    )}
                  </h1>
                  
                </div>
               
               <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-sm font-medium">
                  
                  <div className="flex items-center gap-3">
                    <a href={`tel:${servant.phone}`} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                      <Phone size={16} />
                      {servant.phone}
                    </a>
                    <WhatsAppButton phone={servant.phone} showText className="h-8" />
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar size={16} />
                    {t('servants.col.last_active')}: {servant.lastActivityDate}
                  </div>
               </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
              <div className="bg-muted/50 p-4 rounded-2xl text-center min-w-[120px] border">
                <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">{t('servants.col.assigned')}</p>
                <p className="text-2xl font-black text-foreground">{servant.assignedCount}</p>
              </div>
              <div className="bg-primary/5 p-4 rounded-2xl text-center min-w-[120px] border border-primary/10">
                <p className="text-[10px] font-bold text-primary uppercase mb-1">{t('servant_progress.visited')}</p>
                <p className="text-2xl font-black text-primary">{servant.visitedCount}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Profile Grid */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left Column (1/3) */}
          <div className="space-y-8">
             <ServantProfileLeft servant={servant} />
             <FamilyCard members={servant.familyMembers} />
          </div>

          {/* Right Column (2/3) */}
          <div className="lg:col-span-2 space-y-8">
             <ServantProfileRight servant={servant} />

             <div className="bg-card border rounded-3xl overflow-hidden shadow-sm">
                <div className="flex items-center justify-between px-6 py-4 border-b bg-muted/10">
                   <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                      <Users size={18} className="text-primary" />
                      {t('servant_profile.assigned_people')}
                   </h3>
                   <button 
                     onClick={() => setIsAssignModalOpen(true)}
                     className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-[10px] font-bold hover:bg-primary hover:text-white transition-all border border-primary/20"
                   >
                      + {language === 'ar' ? 'تكليف أشخاص جدد' : 'Assign New People'}
                   </button>
                </div>
                <div className="flex border-b">
                   <button 
                     onClick={() => setActiveTab('assigned')}
                     className={cn(
                       "flex-1 px-6 py-4 text-sm font-bold transition-colors border-b-2",
                       activeTab === 'assigned' ? "border-primary text-primary bg-primary/5" : "border-transparent text-muted-foreground hover:bg-muted/50"
                     )}
                   >
                     <div className="flex items-center justify-center gap-2">
                        <Users size={18} />
                        {t('servant_profile.assigned_people')}
                        <span className="ml-2 px-2 py-0.5 rounded-full bg-muted text-[10px]">
                           {assignedPeople.length}
                        </span>
                     </div>
                   </button>
                   <button 
                     onClick={() => setActiveTab('activity')}
                     className={cn(
                       "flex-1 px-6 py-4 text-sm font-bold transition-colors border-b-2",
                       activeTab === 'activity' ? "border-primary text-primary bg-primary/5" : "border-transparent text-muted-foreground hover:bg-muted/50"
                     )}
                   >
                     <div className="flex items-center justify-center gap-2">
                        <History size={18} />
                        {language === 'ar' ? 'نشاط الخادم' : 'Servant Activity'}
                        <span className="ml-2 px-2 py-0.5 rounded-full bg-muted text-[10px]">
                           {activityNotes.length}
                        </span>
                     </div>
                   </button>
                </div>

                <div className="p-6">
                   {activeTab === 'assigned' ? (
                      <div className="grid gap-4 sm:grid-cols-2">
                         {assignedPeople.map((person) => (
                           <Link 
                             key={person.id}
                             href={`/admin/people/${person.id}`}
                             className="flex items-center justify-between p-4 rounded-2xl bg-muted/20 hover:bg-muted/40 transition-all border border-transparent hover:border-primary/20 group"
                           >
                             <div className="flex items-center gap-3">
                                <AvatarInitials 
                                  initials={language === 'ar' ? person.nameAr[0] : person.nameEn[0]} 
                                  color={person.gender === 'male' ? 'var(--purple)' : 'var(--crimson)'}
                                  size="sm"
                                />
                                <div className="min-w-0">
                                   <p className="text-sm font-bold text-foreground truncate group-hover:text-primary transition-colors">
                                      {language === 'ar' ? person.nameAr : person.nameEn}
                                   </p>
                                   <p className="text-[10px] text-muted-foreground truncate">
                                      {language === 'ar' ? person.neighborhoodAr : person.neighborhood}
                                   </p>
                                </div>
                             </div>
                             <ChevronRight size={16} className={cn("text-muted-foreground transition-transform group-hover:translate-x-1", isRTL ? "rotate-180 group-hover:-translate-x-1" : "")} />
                           </Link>
                         ))}
                         {assignedPeople.length === 0 && (
                           <div className="col-span-full py-12 text-center text-muted-foreground italic">
                              {t('servant_profile.no_assigned')}
                           </div>
                         )}
                      </div>
                   ) : (
                      <div className="space-y-4">
                         {activityNotes.map((note) => {
                           const target = mockPeople.find(p => p.id === note.personId);
                           return (
                             <div key={note.id} className="p-4 rounded-2xl bg-muted/20 border space-y-3">
                                <div className="flex items-center justify-between">
                                   <div className="flex items-center gap-2">
                                      <span className="px-2 py-0.5 rounded-md bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">
                                         {note.type}
                                      </span>
                                      <span className="text-[10px] text-muted-foreground font-medium">
                                         {note.date.split('T')[0]}
                                      </span>
                                   </div>
                                   <StatusBadge variant={note.priority === 'high' ? 'overdue' : 'pending'} className="text-[10px]" />
                                </div>
                                <div className="flex items-center justify-between gap-4">
                                   <p className="text-sm text-foreground italic flex-1">
                                      "{language === 'ar' ? note.notesAr : note.notes}"
                                   </p>
                                   <Link 
                                     href={`/admin/people/${note.personId}`}
                                     className="flex items-center gap-1 text-[10px] font-bold text-primary hover:underline whitespace-nowrap"
                                   >
                                      {target ? (language === 'ar' ? target.nameAr : target.nameEn) : note.personId}
                                      <ArrowRight size={10} className={cn(isRTL ? "rotate-180" : "")} />
                                   </Link>
                                </div>
                             </div>
                           );
                         })}
                         {activityNotes.length === 0 && (
                           <div className="py-12 text-center text-muted-foreground italic">
                              {t('servant_profile.no_notes')}
                           </div>
                         )}
                      </div>
                   )}
                </div>
             </div>

             {/* Follow-up Timeline (Notes ABOUT this servant) */}
             <div className="space-y-4">
                <h2 className="text-xl font-bold flex items-center gap-2 px-2">
                   <MessageSquare size={22} className="text-primary" />
                   {language === 'ar' ? 'سجل متابعة الخادم' : 'Servant Follow-up Log'}
                </h2>
                <FollowupTimeline 
                  notes={followupNotesAboutServant}
                  onAddEntry={() => setIsFollowupModalOpen(true)}
                />
             </div>
          </div>
        </div>
      </div>

      <AssignPeopleModal 
        isOpen={isAssignModalOpen}
        onClose={() => setIsAssignModalOpen(false)}
        servantId={id}
        assignedPersonIds={assignedPeople.map(p => p.id)}
      />
      <AddServantFollowupModal 
        isOpen={isFollowupModalOpen}
        onClose={() => setIsFollowupModalOpen(false)}
        servantName={language === 'ar' ? servant.nameAr : servant.nameEn}
      />
    </DashboardLayout>
  );
}
