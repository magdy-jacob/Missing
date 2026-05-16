'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/hooks/useLanguage';
import { 
  History, 
  Search, 
  Filter, 
  Calendar,
  Phone,
  Home,
  MessageSquare,
  User,
  Clock,
  ArrowUpDown,
  UserCheck,
  AlertTriangle,
  ExternalLink,
  Edit2,
  Trash2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { mockFollowupNotes, mockPeople, mockServants } from '@/lib/mock-data';
import Link from 'next/link';
import { showAlert } from '@/lib/alerts';

export function PriestFollowupLog() {
  const { t, language, isRTL } = useLanguage();
  const CURRENT_PRIEST_ID = 'f1'; // Father Maximus
  
  // State for filters
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'high' | 'normal'>('all');
  const [servantFilter, setServantFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  const handleEditNote = (noteId: string) => {
    showAlert(
      language === 'ar' ? 'تعديل الملاحظة' : 'Edit Note',
      language === 'ar' ? 'نموذج تعديل الملاحظة قيد التطوير' : 'The edit note form is under development',
      'info',
      language
    );
  };

  const handleDeleteNote = (noteId: string) => {
    showAlert(
      language === 'ar' ? 'حذف الملاحظة' : 'Delete Note',
      language === 'ar' ? 'هل أنت متأكد من رغبتك في حذف هذه الملاحظة؟' : 'Are you sure you want to delete this note?',
      'warning',
      language
    ).then((result) => {
      if (result.isConfirmed) {
        showAlert(
          language === 'ar' ? 'تم الحذف' : 'Deleted',
          language === 'ar' ? 'تم حذف الملاحظة بنجاح' : 'Note deleted successfully',
          'success',
          language
        );
      }
    });
  };

  // Process and Filter Data
  const filteredNotes = useMemo(() => {
    let result = [...mockFollowupNotes];

    // Filter by Priority
    if (priorityFilter !== 'all') {
      result = result.filter(note => note.priority === priorityFilter);
    }

    // Filter by Servant
    if (servantFilter !== 'all') {
      result = result.filter(note => note.servantId === servantFilter);
    }

    // Search by Person or Servant Name
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(note => {
        const person = mockPeople.find(p => p.id === note.personId);
        const personName = (language === 'ar' ? person?.nameAr : person?.nameEn)?.toLowerCase() || '';
        const servantName = (language === 'ar' ? note.servantNameAr : note.servantNameEn).toLowerCase();
        return personName.includes(query) || servantName.includes(query) || note.notes.toLowerCase().includes(query) || note.notesAr.includes(query);
      });
    }

    // Sort by Date
    result.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
    });

    return result;
  }, [searchQuery, priorityFilter, servantFilter, sortOrder, language]);

  return (
    <div className="space-y-8">
      {/* Filter Bar */}
      <div className="bg-card border border-border/50 rounded-[2rem] p-6 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative group md:col-span-1">
            <Search className={cn(
              "absolute top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors",
              isRTL ? "right-4" : "left-4"
            )} size={18} />
            <input
              type="text"
              placeholder={t('people.search')}
              className={cn(
                "w-full py-3 bg-secondary/30 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all outline-none text-sm font-medium",
                isRTL ? "pr-11 pl-4" : "pl-11 pr-4"
              )}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Priority Filter */}
          <div className="relative">
            <Filter className={cn(
              "absolute top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none",
              isRTL ? "right-4" : "left-4"
            )} size={18} />
            <select 
              className={cn(
                "w-full py-3 bg-secondary/30 border-none rounded-2xl appearance-none focus:ring-2 focus:ring-primary/20 outline-none font-medium text-foreground cursor-pointer text-sm",
                isRTL ? "pr-11 pl-10" : "pl-11 pr-10"
              )}
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value as any)}
            >
              <option value="all">{t('followup.priority.all')}</option>
              <option value="high">{t('followup.priority.high')}</option>
              <option value="normal">{t('followup.priority.normal')}</option>
            </select>
          </div>

          {/* Servant Filter */}
          <div className="relative">
            <UserCheck className={cn(
              "absolute top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none",
              isRTL ? "right-4" : "left-4"
            )} size={18} />
            <select 
              className={cn(
                "w-full py-3 bg-secondary/30 border-none rounded-2xl appearance-none focus:ring-2 focus:ring-primary/20 outline-none font-medium text-foreground cursor-pointer text-sm",
                isRTL ? "pr-11 pl-10" : "pl-11 pr-10"
              )}
              value={servantFilter}
              onChange={(e) => setServantFilter(e.target.value)}
            >
              <option value="all">{t('people.filter.all')} ({t('nav.servants')})</option>
              {mockServants.map(s => (
                <option key={s.id} value={s.id}>
                  {language === 'ar' ? s.nameAr : s.nameEn}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Order */}
          <div className="relative">
            <ArrowUpDown className={cn(
              "absolute top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none",
              isRTL ? "right-4" : "left-4"
            )} size={18} />
            <select 
              className={cn(
                "w-full py-3 bg-secondary/30 border-none rounded-2xl appearance-none focus:ring-2 focus:ring-primary/20 outline-none font-medium text-foreground cursor-pointer text-sm",
                isRTL ? "pr-11 pl-10" : "pl-11 pr-10"
              )}
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as any)}
            >
              <option value="newest">{t('followup.sort.newest')}</option>
              <option value="oldest">{t('followup.sort.oldest')}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Logs Timeline */}
      <div className="relative space-y-6">
        <AnimatePresence mode="popLayout">
          {filteredNotes.length > 0 ? (
            filteredNotes.map((note, index) => {
              const person = mockPeople.find(p => p.id === note.personId);
              const isHigh = note.priority === 'high';
              
              return (
                <motion.div
                  key={note.id}
                  layout
                  initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: index * 0.05 }}
                  className={cn(
                    "group relative bg-card border border-border/50 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all overflow-hidden",
                    isHigh ? "border-l-4 border-l-red-500" : "border-l-4 border-l-primary/30"
                  )}
                >
                  {/* High Priority Badge */}
                  {isHigh && (
                    <div className={cn(
                      "absolute top-0",
                      isRTL ? "left-0" : "right-0"
                    )}>
                       <div className={cn(
                         "bg-red-500 text-white text-[10px] font-black px-3 py-1 uppercase tracking-tighter shadow-sm",
                         isRTL ? "rounded-br-xl" : "rounded-bl-xl"
                       )}>
                          {t('followup.priority.high')}
                       </div>
                    </div>
                  )}

                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Left: Type Icon & Date */}
                    <div className="flex md:flex-col items-center md:items-start gap-4 md:min-w-[120px]">
                      <div className={cn(
                        "w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg transition-transform group-hover:scale-110",
                        note.type === 'visit' ? "bg-primary" : 
                        note.type === 'call' ? "bg-blue-500" : "bg-teal-500"
                      )}>
                        {note.type === 'visit' ? <Home size={24} /> :
                         note.type === 'call' ? <Phone size={24} /> : <MessageSquare size={24} />}
                      </div>
                      <div className="space-y-0.5 text-center md:text-start">
                        <p className="text-[10px] font-black text-muted-foreground uppercase">
                          {note.type === 'visit' ? (language === 'ar' ? 'زيارة' : 'Visit') :
                           note.type === 'call' ? (language === 'ar' ? 'مكالمة' : 'Call') : (language === 'ar' ? 'رسالة' : 'Message')}
                        </p>
                        <p className="text-sm font-black text-foreground">{note.date.split('T')[0]}</p>
                      </div>
                    </div>

                    {/* Center: Content */}
                    <div className="flex-1 space-y-4">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                        <div className="space-y-1">
                          <p className="text-xs font-bold text-primary">{t('followup.regarding')}</p>
                          <Link href={`/priest/people/${note.personId}`} className="text-xl font-black text-foreground hover:text-primary transition-colors inline-flex items-center gap-2">
                            {language === 'ar' ? person?.nameAr : person?.nameEn}
                            <User size={16} className="text-muted-foreground" />
                          </Link>
                        </div>

                        <div className="bg-secondary/50 px-4 py-2 rounded-2xl flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs uppercase">
                            {note.servantNameEn[0]}
                          </div>
                          <div>
                            <Link href={`/priest/servants/${note.servantId}`} className="hover:text-primary transition-colors inline-flex flex-col items-start gap-0.5">
                             <p className="text-[10px] font-bold text-muted-foreground leading-none">{t('followup.written_by')}</p>
                             <p className="text-sm font-bold text-foreground leading-none mt-1">
                               {language === 'ar' ? note.servantNameAr : note.servantNameEn}
                             </p>
                            </Link>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-muted/30 rounded-2xl border border-border/30 group-hover:bg-card transition-colors">
                        <p className="text-foreground leading-relaxed italic text-sm">
                          "{language === 'ar' ? note.notesAr : note.notes}"
                        </p>
                      </div>
                    </div>

                    {/* Actions for own notes */}
                    {note.servantId === CURRENT_PRIEST_ID && (
                      <div className="flex md:flex-col gap-2 shrink-0 self-center md:self-auto opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => handleEditNote(note.id)}
                          className="p-2.5 rounded-xl bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all shadow-sm"
                          title={language === 'ar' ? 'تعديل' : 'Edit'}
                        >
                          <Edit2 size={16} />
                        </button>
                        <button 
                          onClick={() => handleDeleteNote(note.id)}
                          className="p-2.5 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm"
                          title={language === 'ar' ? 'حذف' : 'Delete'}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-32 text-center space-y-6"
            >
              <div className="w-24 h-24 bg-secondary/50 rounded-full flex items-center justify-center mx-auto text-muted-foreground shadow-inner">
                <Search size={48} />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-foreground">{t('people.empty')}</h3>
                <p className="text-muted-foreground max-w-xs mx-auto">
                  {language === 'ar' ? 'حاول تعديل خيارات التصفية للوصول لنتائج أفضل' : 'Try adjusting your filters to find what you\'re looking for.'}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
