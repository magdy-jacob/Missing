'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Filter, 
  X, 
  Grid, 
  List, 
  Phone, 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  Cake, 
  ChevronRight,
  Mars as Male,
  Venus as Female,
  ArrowRight,
  AlertTriangle,
  Home
} from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { mockPeople, CURRENT_SERVANT_ID, getUpcomingBirthdays, getLatestHomeVisitDate } from '@/lib/mock-data';
import { AvatarInitials } from '@/components/shared/AvatarInitials';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { getVisitStatus } from '@/lib/person-utils';
import { WhatsAppButton } from '@/components/shared/WhatsAppButton';
import { calculateAge, isBirthdaySoon, getAvatarColor } from '@/lib/date-utils';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export function ServantAssignmentList() {
  const { t, language, isRTL } = useLanguage();
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'pending'>('all');
  const [visitedIds, setVisitedIds] = useState<string[]>([]);

  const toggleVisited = (id: string) => {
    setVisitedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const myPeople = mockPeople.filter(p => p.servantId === CURRENT_SERVANT_ID);
  const birthdays = getUpcomingBirthdays(CURRENT_SERVANT_ID, 14);

  const filteredPeople = myPeople.filter(p => {
    const matchesSearch = 
      p.nameAr.includes(search) || 
      p.nameEn.toLowerCase().includes(search.toLowerCase());
    
    const matchesStatus = 
      statusFilter === 'all' || 
      (statusFilter === 'completed' && getVisitStatus(p) === 'visited') ||
      (statusFilter === 'pending' && getVisitStatus(p) !== 'visited');

    return matchesSearch && matchesStatus;
  }).sort((a, b) => {
    // Completed people to bottom
    if (getVisitStatus(a) === 'visited' && getVisitStatus(b) !== 'visited') return 1;
    if (getVisitStatus(a) !== 'visited' && getVisitStatus(b) === 'visited') return -1;
    return 0;
  });

  return (
    <div className="space-y-6">
      {/* Filters Bar */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between bg-card p-6 rounded-[2rem] border border-border/50 shadow-sm">
        <div className="relative flex-1 max-w-xl">
          <Search className={cn(
            "absolute top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground",
            isRTL ? "right-4" : "left-4"
          )} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('people.search')}
            className={cn(
              "w-full h-14 rounded-2xl border-2 border-transparent bg-secondary/50 py-2 text-lg shadow-inner transition-all focus:ring-4 focus:ring-primary/10 focus:border-primary/30 outline-none",
              isRTL ? "pr-12" : "pl-12"
            )}
          />
        </div>

        <div className="flex items-center gap-3 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
          <div className="flex bg-secondary/50 p-1 rounded-xl border border-border/50">
            <button 
              onClick={() => setView('grid')}
              className={cn("p-2 rounded-lg transition-all", view === 'grid' ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground")}
            >
              <Grid size={20} />
            </button>
            <button 
              onClick={() => setView('list')}
              className={cn("p-2 rounded-lg transition-all", view === 'list' ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground")}
            >
              <List size={20} />
            </button>
          </div>

          <div className="h-8 w-[1px] bg-border mx-1" />

          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="bg-secondary/50 border-2 border-transparent rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:border-primary/30 transition-all cursor-pointer"
          >
            <option value="all">{t('servant.assignments.status.all')}</option>
            <option value="completed">{t('servant.assignments.status.completed')}</option>
            <option value="pending">{t('servant.assignments.status.pending')}</option>
          </select>
        </div>
      </div>

      {/* Grid View */}
      <AnimatePresence mode="popLayout">
        <motion.div 
          layout
          className={cn(
            "grid gap-6",
            view === 'grid' ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
          )}
        >
          {filteredPeople.map((person, index) => {
            const isCompleted = getVisitStatus(person) === 'visited' || visitedIds.includes(person.id);
            const birthdayAlert = birthdays.find(b => b.personId === person.id);

            return (
              <motion.div
                key={person.id}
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
                {/* Decorative background element */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors duration-500" />

                <div className="p-6 sm:p-8 relative z-10 space-y-6">
                  {/* Header Section */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className="relative shrink-0">
                        <div className={cn(
                          "absolute inset-0 rounded-2xl blur-lg transition-opacity duration-500 opacity-0 group-hover:opacity-100",
                          isCompleted ? "bg-green-500/20" : "bg-primary/20"
                        )} />
                        <AvatarInitials 
                          name={language === 'ar' ? person.nameAr : person.nameEn}
                          size="xl"
                          color={getAvatarColor(person.birthDate, isCompleted ? "#2D7A4F" : "#4A235A")}
                        />
                        {birthdayAlert && (
                          <motion.div 
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="absolute -top-1 -right-1 bg-gold text-white p-1.5 rounded-full shadow-lg z-20"
                          >
                            <Cake size={14} />
                          </motion.div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-lg sm:text-xl font-black text-foreground tracking-tight group-hover:text-primary transition-colors truncate flex items-center gap-2">
                          <Link 
                            href={`/servant/assignments/${person.id}`}
                            className="hover:underline underline-offset-4"
                          >
                            {language === 'ar' ? person.nameAr : person.nameEn}
                          </Link>
                          {isBirthdaySoon(person.birthDate) && (
                            <motion.div
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ repeat: Infinity, duration: 2 }}
                            >
                              <AlertTriangle size={18} className="text-yellow-500 fill-yellow-500/20" />
                            </motion.div>
                          )}
                        </h3>
                        <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                          <span className={cn(
                            "text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-lg flex items-center gap-1 transition-colors",
                            "bg-secondary/80 text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary"
                          )}>
                            {person.gender === 'male' ? <Male size={10} className="text-blue-500" /> : <Female size={10} className="text-pink-500" />}
                            {calculateAge(person.birthDate)} {t('profile.years')}
                          </span>
                          <span className="text-[10px] sm:text-xs font-bold text-muted-foreground bg-secondary/80 px-2 py-0.5 rounded-lg flex items-center gap-1">
                            <MapPin size={10} className="text-primary" />
                            {language === 'ar' ? person.neighborhoodAr : person.neighborhood}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="shrink-0 scale-90 sm:scale-100 origin-top-right">
                      <StatusBadge variant={getVisitStatus(person)} />
                    </div>
                  </div>

                  {/* Contact & Status Info */}
                  <div className="grid grid-cols-1 gap-3">
                    <a 
                      href={`tel:${person.phone}`}
                      className="flex items-center justify-between p-4 rounded-2xl bg-secondary/40 hover:bg-primary/10 hover:text-primary transition-all group/phone border border-transparent hover:border-primary/20"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-background rounded-xl shadow-sm text-muted-foreground group-hover/phone:text-primary transition-colors border border-border/50">
                          <Phone size={14} />
                        </div>
                        <span className="text-sm font-black tracking-wider">{person.phone}</span>
                      </div>
                      <ChevronRight size={16} className={cn(
                        "text-muted-foreground transition-all duration-300",
                        isRTL ? "rotate-180 group-hover/phone:-translate-x-1" : "group-hover/phone:translate-x-1"
                      )} />
                    </a>

                    <WhatsAppButton 
                      phone={person.phone} 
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
                          {getLatestHomeVisitDate(person.id) 
                            ? new Date(getLatestHomeVisitDate(person.id)!).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' }) 
                            : t('status.never')}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Birthday Alert Banner */}
                  {birthdayAlert && (
                    <div className="bg-gold/10 border border-gold/20 p-4 rounded-2xl flex items-center gap-3 overflow-hidden relative group/alert">
                       <div className="absolute inset-0 bg-gold/5 translate-x-full group-hover/alert:translate-x-0 transition-transform duration-1000" />
                       <div className="w-10 h-10 bg-gold/20 rounded-xl flex items-center justify-center text-gold relative z-10">
                         <Cake size={20} />
                       </div>
                       <div className="flex flex-col relative z-10">
                         <span className="text-[10px] uppercase font-black tracking-wider text-gold/60">Upcoming Event</span>
                         <span className="text-sm font-black text-gold">
                           {t('servant.dashboard.days_remaining').replace('{days}', birthdayAlert.daysRemaining.toString())}
                         </span>
                       </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-2">
                    <Link 
                      href={`/servant/assignments/${person.id}`}
                      className={cn(
                        "flex-[2] py-4 rounded-2xl font-black text-xs sm:text-sm uppercase tracking-widest flex items-center justify-center gap-2 transition-all duration-300 shadow-lg active:scale-95",
                        isCompleted 
                          ? "bg-secondary text-foreground hover:bg-secondary/80" 
                          : "bg-primary text-primary-foreground hover:shadow-primary/20 hover:scale-[1.02]"
                      )}
                    >
                      {t('servant.assignments.followup')}
                      {isRTL ? <ArrowRight size={18} className="rotate-180" /> : <ArrowRight size={18} />}
                    </Link>
                    
                    <button 
                      onClick={() => toggleVisited(person.id)}
                      title="Mark as Visited"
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

                {/* Status Indicator Bar at Bottom */}
                <div className={cn(
                  "h-1.5 w-full",
                  isCompleted ? "bg-green-500" : "bg-transparent"
                )} />
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {filteredPeople.length === 0 && (
        <div className="py-20 text-center space-y-4 bg-card rounded-[3rem] border-2 border-dashed border-border/50">
          <div className="w-20 h-20 bg-muted/20 rounded-full flex items-center justify-center mx-auto text-muted-foreground">
             <Search size={40} />
          </div>
          <div className="space-y-1">
            <h3 className="text-2xl font-black text-foreground">{t('people.empty')}</h3>
            <p className="text-muted-foreground font-medium">Try adjusting your filters or search terms</p>
          </div>
          <button 
            onClick={() => { setSearch(''); setStatusFilter('all'); }}
            className="text-primary font-black uppercase tracking-widest text-sm hover:underline"
          >
            {t('common.clear')}
          </button>
        </div>
      )}
    </div>
  );
}

