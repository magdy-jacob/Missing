'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/hooks/useLanguage';
import { 
  ClipboardList, 
  UserCheck, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  Plus,
  Search,
  MoreVertical,
  Calendar,
  User,
  MessageSquare,
  History,
  Phone,
  Grid,
  List,
  ChevronRight,
  ArrowRight,
  Mars as Male,
  Venus as Female,
  MapPin,
  Cake,
  Home
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { getTaskAssignments, mockPeople, mockServants, mockPriest, getLatestHomeVisitDate } from '@/lib/mock-data';
import { AvatarInitials } from '@/components/shared/AvatarInitials';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { showAlert } from '@/lib/alerts';
import Link from 'next/link';
import { calculateAge, isBirthdaySoon } from '@/lib/date-utils';
import { WhatsAppButton } from '@/components/shared/WhatsAppButton';
import { getVisitStatus } from '@/lib/person-utils';

export function PriestAssignments() {
  const { t, language, isRTL } = useLanguage();
  const [activeTab, setActiveTab] = useState<'followup' | 'confession'>('followup');
  const [search, setSearch] = useState('');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  
  const assignments = getTaskAssignments().filter(a => 
    a.servantId === 'f1' && a.type === activeTab
  );

  const handleCompleteTask = (id: string) => {
    showAlert(
      language === 'ar' ? 'تم التنفيذ!' : 'Completed!',
      language === 'ar' ? 'تم تسجيل إتمام التكليف بنجاح' : 'Assignment marked as completed successfully',
      'success',
      language
    );
  };

  const handleNewAssignment = () => {
    showAlert(
      language === 'ar' ? 'قريباً' : 'Coming Soon',
      language === 'ar' ? 'نموذج إضافة تكليف جديد قيد التطوير' : 'The new assignment form is under development',
      'info',
      language
    );
  };

  const filteredAssignments = assignments.filter(assignment => {
    const person = mockPeople.find(p => p.id === assignment.personId);
    const searchLower = search.toLowerCase();
    
    return (
      person?.nameAr.toLowerCase().includes(searchLower) ||
      person?.nameEn.toLowerCase().includes(searchLower) ||
      person?.phone.includes(search)
    );
  });

  return (
    <div className="bg-card rounded-[2rem] border shadow-sm flex flex-col">
      {/* Header */}
      <div className="p-6 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-primary/10 text-primary">
            <ClipboardList size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-foreground">
              {language === 'ar' ? 'التكليفات الرعوية' : 'Pastoral Assignments'}
            </h3>
            <p className="text-xs text-muted-foreground font-medium">
              {language === 'ar' ? 'متابعة تكليفات الافتقاد والاعتراف' : 'Track follow-up and confession tasks'}
            </p>
          </div>
        </div>

        <button 
          onClick={handleNewAssignment}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white text-sm font-bold shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
        >
          <Plus size={18} />
          {language === 'ar' ? 'تكليف جديد' : 'New Assignment'}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b bg-muted/10">
        <button 
          onClick={() => setActiveTab('followup')}
          className={cn(
            "flex-1 px-6 py-4 text-sm font-bold transition-all relative",
            activeTab === 'followup' ? "text-primary" : "text-muted-foreground hover:text-foreground"
          )}
        >
          <div className="flex items-center justify-center gap-2">
            <History size={18} />
            {language === 'ar' ? 'افتقاد' : 'Follow-up'}
            <span className="px-2 py-0.5 rounded-full bg-primary/10 text-[10px]">
              {getTaskAssignments('followup').filter(a => a.servantId === 'f1').length}
            </span>
          </div>
          {activeTab === 'followup' && (
            <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-t-full" />
          )}
        </button>
        <button 
          onClick={() => setActiveTab('confession')}
          className={cn(
            "flex-1 px-6 py-4 text-sm font-bold transition-all relative",
            activeTab === 'confession' ? "text-primary" : "text-muted-foreground hover:text-foreground"
          )}
        >
          <div className="flex items-center justify-center gap-2">
            <UserCheck size={18} />
            {language === 'ar' ? 'اعتراف' : 'Confession'}
            <span className="px-2 py-0.5 rounded-full bg-primary/10 text-[10px]">
              {getTaskAssignments('confession').filter(a => a.servantId === 'f1').length}
            </span>
          </div>
          {activeTab === 'confession' && (
            <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-t-full" />
          )}
        </button>
      </div>

      {/* Filter Bar */}
      <div className="p-4 border-b bg-muted/5 flex items-center gap-4">
        <div className="relative flex-1">
          <Search className={cn(
            "absolute top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4",
            isRTL ? "right-4" : "left-4"
          )} />
          <input 
            type="text"
            placeholder={language === 'ar' ? 'بحث باسم الشخص أو الهاتف...' : 'Search by name or phone...'}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={cn(
              "w-full h-12 bg-background border-2 border-transparent focus:border-primary/20 rounded-xl outline-none transition-all text-sm",
              isRTL ? "pr-10 pl-4" : "pl-10 pr-4"
            )}
          />
        </div>

        <div className="flex bg-secondary/50 p-1 rounded-xl border border-border/50 shrink-0">
          <button 
            onClick={() => setView('grid')}
            className={cn("p-2 rounded-lg transition-all", view === 'grid' ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground")}
          >
            <Grid size={18} />
          </button>
          <button 
            onClick={() => setView('list')}
            className={cn("p-2 rounded-lg transition-all", view === 'list' ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground")}
          >
            <List size={18} />
          </button>
        </div>
      </div>

      {/* List Area */}
      <div className="p-4 sm:p-6">
        <AnimatePresence mode="popLayout">
          <motion.div 
            layout
            className={cn(
              "grid gap-6",
              view === 'grid' ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
            )}
          >
            {filteredAssignments.map((assignment, index) => {
              const person = mockPeople.find(p => p.id === assignment.personId);
              const priest = mockPriest;
              const isCompleted = assignment.status === 'completed';
              
              const actionLink = activeTab === 'followup' 
                ? `/priest/assignments/${person?.id}` 
                : `/priest/confessions/${person?.id}`;
                
              const actionLabel = activeTab === 'followup' 
                ? (language === 'ar' ? 'افتقاد' : 'Follow-up')
                : (language === 'ar' ? 'اعتراف' : 'Confession');

              if (view === 'grid') {
                return (
                  <motion.div
                    key={assignment.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className={cn(
                      "group relative overflow-hidden rounded-[2.5rem] border-2 transition-all duration-500",
                      isCompleted 
                        ? "bg-muted/5 border-green-500/20 shadow-sm" 
                        : "bg-card border-border/50 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/5"
                    )}
                  >
                    <div className="p-6 relative z-10 space-y-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="relative shrink-0">
                            <AvatarInitials 
                              initials={person ? (language === 'ar' ? person.nameAr[0] : person.nameEn[0]) : '?'}
                              size="xl"
                              color={person?.gender === 'male' ? '#4A235A' : '#8B1A1A'}
                            />
                          </div>
                          <div className="min-w-0">
                            <h3 className="text-lg font-black text-foreground tracking-tight group-hover:text-primary transition-colors truncate">
                              <Link 
                                href={actionLink}
                                className="hover:underline underline-offset-4"
                              >
                                {language === 'ar' ? person?.nameAr : person?.nameEn}
                              </Link>
                            </h3>
                            <div className="flex flex-wrap items-center gap-1.5 mt-1">
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-secondary/80 text-muted-foreground flex items-center gap-1">
                                {person?.gender === 'male' ? <Male size={10} className="text-blue-500" /> : <Female size={10} className="text-pink-500" />}
                                {person ? calculateAge(person.birthDate) : '?'} {t('profile.years')}
                              </span>
                              <span className="text-[10px] font-bold text-muted-foreground bg-secondary/80 px-2 py-0.5 rounded-lg flex items-center gap-1">
                                <MapPin size={10} className="text-primary" />
                                {language === 'ar' ? person?.neighborhoodAr : person?.neighborhood}
                              </span>
                            </div>
                          </div>
                        </div>
                        <StatusBadge variant={isCompleted ? 'active' : 'pending'} />
                      </div>

                      <div className="grid grid-cols-1 gap-3">
                        <a 
                          href={`tel:${person?.phone}`}
                          className="flex items-center justify-between p-4 rounded-2xl bg-secondary/40 hover:bg-primary/10 hover:text-primary transition-all group/phone border border-transparent hover:border-primary/20"
                        >
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-background rounded-xl shadow-sm text-muted-foreground group-hover/phone:text-primary transition-colors border border-border/50">
                              <Phone size={14} />
                            </div>
                            <span className="text-sm font-black tracking-wider tabular-nums">{person?.phone}</span>
                          </div>
                          <ChevronRight size={16} className={cn("text-muted-foreground transition-all", isRTL ? "rotate-180" : "")} />
                        </a>

                        <WhatsAppButton 
                          phone={person?.phone || ''} 
                          showText 
                          className="w-full py-4 rounded-2xl justify-center" 
                        />

                        <div className="flex items-center gap-4 p-4 rounded-2xl bg-secondary/20 border border-border/10">
                          <div className="p-2 bg-background rounded-xl shadow-sm text-muted-foreground border border-border/50">
                            <Home size={14} className="text-primary" />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[9px] uppercase font-black tracking-widest text-muted-foreground/60">{language === 'ar' ? 'آخر زيارة منزلية' : 'Last Home Visit'}</span>
                            <span className="text-sm font-bold text-foreground">
                              {person && getLatestHomeVisitDate(person.id) 
                                ? new Date(getLatestHomeVisitDate(person.id)!).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US') 
                                : (language === 'ar' ? 'لم يتم الزيارة' : 'Never Visited')}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-3 pt-2">
                        <Link 
                          href={actionLink}
                          className={cn(
                            "flex-[2] py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all duration-300 shadow-lg active:scale-95",
                            isCompleted 
                              ? "bg-secondary text-foreground hover:bg-secondary/80" 
                              : "bg-primary text-primary-foreground hover:shadow-primary/20 hover:scale-[1.02]"
                          )}
                        >
                          {actionLabel}
                          {isRTL ? <ArrowRight size={18} className="rotate-180" /> : <ArrowRight size={18} />}
                        </Link>
                        
                        <button 
                          onClick={() => handleCompleteTask(assignment.id)}
                          className={cn(
                            "flex-1 rounded-2xl flex items-center justify-center transition-all duration-300 border active:scale-95",
                            isCompleted 
                              ? "bg-green-500 text-white border-green-500 shadow-lg shadow-green-500/20" 
                              : "bg-secondary text-muted-foreground border-transparent hover:bg-green-500/10 hover:text-green-500 hover:border-green-500/20"
                          )}
                        >
                          <CheckCircle2 size={22} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              }

              return (
                <motion.div
                  key={assignment.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="group relative p-5 rounded-2xl border bg-card hover:border-primary/30 transition-all shadow-sm hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex gap-4">
                      <div className="relative">
                        <AvatarInitials 
                          initials={person ? (language === 'ar' ? person.nameAr[0] : person.nameEn[0]) : '?'}
                          color={person?.gender === 'male' ? '#4A235A' : '#8B1A1A'}
                          size="md"
                        />
                        <div className={cn(
                          "absolute -bottom-1 -right-1 p-1 rounded-full border-2 border-background",
                          assignment.type === 'followup' ? "bg-blue-500" : "bg-purple-500"
                        )}>
                          {assignment.type === 'followup' ? <History size={10} className="text-white" /> : <UserCheck size={10} className="text-white" />}
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Link 
                            href={activeTab === 'followup' ? `/priest/assignments/${person?.id}` : `/priest/people/${person?.id}`}
                            className="font-bold text-foreground hover:text-primary transition-colors underline-offset-4 hover:underline"
                          >
                            {language === 'ar' ? person?.nameAr : person?.nameEn}
                          </Link>
                          <StatusBadge variant={isCompleted ? 'active' : 'pending'} className="text-[9px]" />
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-[11px] text-muted-foreground font-medium">
                          <div className="flex items-center gap-1">
                            <User size={12} className="text-primary/60" />
                            <span className="text-foreground">{language === 'ar' ? 'الكاهن المسئول: ' : 'Priest: '}</span>
                            <span className="font-bold text-primary">
                              {language === 'ar' ? priest?.nameAr : priest?.nameEn}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar size={12} className="text-primary/60" />
                            <span className="text-foreground">{language === 'ar' ? 'تاريخ التكليف: ' : 'Assigned: '}</span>
                            {assignment.assignedDate}
                          </div>
                          
                          {person && (
                            <>
                              <div className="flex items-center gap-1">
                                <Phone size={12} className="text-primary/60" />
                                <span className="text-foreground tabular-nums">{person.phone}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Home size={12} className="text-primary/60" />
                                <span className="text-foreground">
                                  {language === 'ar' ? 'آخر زيارة: ' : 'Last Visit: '}
                                  {getLatestHomeVisitDate(person.id) || '-'}
                                </span>
                              </div>
                            </>
                          )}
                        </div>

                        {assignment.notesAr && (
                          <div className="mt-3 p-3 rounded-xl bg-muted/30 border border-border/50">
                            <p className="text-xs text-muted-foreground leading-relaxed flex gap-2">
                              <MessageSquare size={14} className="shrink-0 text-primary/40 mt-0.5" />
                              <span className="italic">"{language === 'ar' ? assignment.notesAr : assignment.notesEn || assignment.notesAr}"</span>
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      {!isCompleted && (
                        <button 
                          onClick={() => handleCompleteTask(assignment.id)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-success-500/10 text-success-500 hover:bg-success-500 hover:text-white transition-all text-[11px] font-black"
                        >
                          <CheckCircle2 size={14} />
                          {language === 'ar' ? 'تم التنفيذ' : 'Mark Complete'}
                        </button>
                      )}
                      
                      <button className="p-2 rounded-xl hover:bg-muted text-muted-foreground transition-colors opacity-0 group-hover:opacity-100 flex items-center justify-center">
                        <MoreVertical size={18} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {filteredAssignments.length === 0 && (
          <div className="py-20 text-center space-y-4">
            <div className="p-6 bg-muted/50 rounded-full w-fit mx-auto text-muted-foreground/20">
              <ClipboardList size={48} />
            </div>
            <div className="space-y-1">
              <p className="text-lg font-bold text-foreground">
                {language === 'ar' ? (activeTab === 'followup' ? 'لا توجد مهام حالية' : 'لا توجد تكليفات') : 'No assignments found'}
              </p>
              <p className="text-sm text-muted-foreground">
                {language === 'ar' 
                  ? (activeTab === 'followup' ? 'أنت ملتزم بكافة مهامك! استمتع بوقتك' : 'ابدأ بإضافة تكليف جديد للخادم') 
                  : 'Start by adding a new assignment'}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer Summary */}
      <div className="p-4 border-t bg-muted/20 flex items-center justify-between text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
        <div className="flex gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-amber-500" />
            {getTaskAssignments(activeTab).filter(a => a.status === 'pending').length} {language === 'ar' ? 'قيد الانتظار' : 'Pending'}
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-success-500" />
            {getTaskAssignments(activeTab).filter(a => a.status === 'completed').length} {language === 'ar' ? 'مكتمل' : 'Completed'}
          </div>
        </div>
        <button className="text-primary hover:underline">
          {language === 'ar' ? 'عرض الكل' : 'View All'}
        </button>
      </div>
    </div>
  );
}
