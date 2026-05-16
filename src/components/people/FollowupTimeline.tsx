'use client';

import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { FollowupNote } from '@/types';
import { History, MessageSquare, Phone, MapPin, Calendar, Info } from 'lucide-react';
import { AvatarInitials } from '@/components/shared/AvatarInitials';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface FollowupTimelineProps {
  notes: FollowupNote[];
  onAddEntry?: () => void;
}

export function FollowupTimeline({ notes, onAddEntry }: FollowupTimelineProps) {
  const { t, language, isRTL } = useLanguage();

  const getActionIcon = (type: string) => {
    switch (type) {
      case 'visit': return <MapPin size={14} />;
      case 'call': return <Phone size={14} />;
      case 'message': return <MessageSquare size={14} />;
      case 'sacrament': return <Info size={14} />;
      default: return <Calendar size={14} />;
    }
  };

  const getActionColor = (type: string) => {
    switch (type) {
      case 'visit': return 'bg-blue-100 text-blue-600 border-blue-200';
      case 'call': return 'bg-green-100 text-green-600 border-green-200';
      case 'message': return 'bg-purple-100 text-purple-600 border-purple-200';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm space-y-6">
      <div className="flex items-center justify-between border-b pb-4">
        <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
          <History size={20} className="text-primary" />
          {t('profile.followup_history')}
        </h3>
        {onAddEntry && (
          <button 
            onClick={onAddEntry}
            className="px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-bold shadow-md shadow-primary/20 hover:scale-105 transition-transform"
          >
             + New Entry
          </button>
        )}
      </div>

      <div className="relative pt-2">
        {/* Vertical Timeline Line */}
        <div className={cn(
          "absolute top-0 bottom-0 w-[2px] bg-border",
          isRTL ? "right-[21px]" : "left-[21px]"
        )} />

        <div className="space-y-8 relative">
          {notes.map((note, index) => (
            <motion.div 
              key={note.id}
              initial={{ opacity: 0, x: isRTL ? 10 : -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex gap-4 relative"
            >
              {/* Timeline Indicator */}
              <div className="z-10 bg-background rounded-full p-1 ring-4 ring-background">
                 <div className={cn(
                   "w-8 h-8 rounded-full flex items-center justify-center border",
                   getActionColor(note.type)
                 )}>
                    {getActionIcon(note.type)}
                 </div>
              </div>

              <div className="flex-1 min-w-0 pb-2">
                 <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                       <span className="text-sm font-bold text-foreground">
                         {language === 'ar' ? note.servantNameAr : note.servantNameEn}
                       </span>
                       <span className="text-[10px] font-bold uppercase text-muted-foreground bg-muted px-2 py-0.5 rounded">
                          {note.type}
                       </span>
                    </div>
                    <span className="text-[10px] font-medium text-muted-foreground">
                       {new Date(note.date).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', {
                          day: 'numeric', month: 'short', year: 'numeric'
                       })}
                    </span>
                 </div>

                 <div className="mt-3 p-4 rounded-2xl bg-muted/30 border border-border/50 relative group">
                    <p className="text-sm text-foreground italic leading-relaxed">
                       "{language === 'ar' ? note.notesAr : note.notes}"
                    </p>
                    
                    {note.nextAction && (
                       <div className="mt-4 pt-4 border-t border-border/50">
                          <div className="flex items-center gap-2">
                             <div className="h-1.5 w-1.5 rounded-full bg-danger animate-pulse" />
                             <span className="text-[10px] font-bold text-danger uppercase tracking-wider">Next Action:</span>
                             <span className="text-xs font-medium text-foreground">
                                {language === 'ar' ? note.nextActionAr : note.nextAction}
                                {note.nextActionDate && ` (${note.nextActionDate})`}
                             </span>
                          </div>
                       </div>
                    )}
                 </div>
              </div>
            </motion.div>
          ))}

          {notes.length === 0 && (
            <div className="py-12 text-center">
               <p className="text-sm text-muted-foreground italic">No follow-up history available</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
