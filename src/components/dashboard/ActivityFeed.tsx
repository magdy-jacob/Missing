'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/hooks/useLanguage';
import { mockFollowupNotes, mockPeople } from '@/lib/mock-data';
import { AvatarInitials } from '@/components/shared/AvatarInitials';
import { cn } from '@/lib/utils';
import { MessageSquare, Phone, MapPin, Users, Info } from 'lucide-react';
import Link from 'next/link';

export function ActivityFeed() {
  const { t, language, isRTL } = useLanguage();

  const getActionIcon = (type: string) => {
    switch (type) {
      case 'visit': return <MapPin size={12} />;
      case 'call': return <Phone size={12} />;
      case 'message': return <MessageSquare size={12} />;
      default: return <Info size={12} />;
    }
  };

  const getRelativeTime = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return t('activity.minute');
    if (diffDays === 1) return `1 ${t('activity.day')}`;
    return `${diffDays} ${t('activity.days')}`;
  };

  return (
    <div className="rounded-2xl border bg-card shadow-sm h-full flex flex-col">
      <div className="p-6 border-b">
        <h3 className="text-lg font-bold text-foreground">{t('activity.title')}</h3>
      </div>

      <div className="flex-1 overflow-y-auto p-6 relative">
        {/* Vertical Line */}
        <div className={cn(
          "absolute top-0 bottom-0 w-[2px] bg-border",
          isRTL ? "right-10" : "left-10"
        )} />

        <div className="space-y-8 relative">
          {mockFollowupNotes.slice(0, 6).map((note, index) => {
            const person = mockPeople.find(p => p.id === note.personId);
            return (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-4 items-start relative"
              >
                {/* Timeline Dot with Avatar */}
                <div className="z-10 bg-background rounded-full ring-4 ring-background">
                  <AvatarInitials 
                    initials={note.servantNameAr.split(' ').map(s => s[0]).join('')}
                    color="#4A235A"
                    size="sm"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm text-foreground">
                      <Link 
                        href={`/admin/servants/${note.servantId}`}
                        className="font-bold hover:text-primary transition-colors underline-offset-4 hover:underline"
                      >
                        {language === 'ar' ? note.servantNameAr : note.servantNameEn}
                      </Link>
                      {" "}{t(`activity.${note.type}`)}{" "}
                      <Link 
                        href={`/admin/people/${note.personId}`}
                        className="font-bold text-primary hover:text-primary-dark transition-colors underline-offset-4 hover:underline"
                      >
                        {language === 'ar' ? person?.nameAr : person?.nameEn}
                      </Link>
                    </p>
                    <span className="text-[10px] text-muted-foreground whitespace-nowrap">
                       {getRelativeTime(note.date)} {t('activity.ago')}
                    </span>
                  </div>

                  <div className="mt-2 p-3 rounded-xl bg-muted/40 border border-border/50">
                    <p className="text-xs text-muted-foreground italic leading-relaxed">
                      "{language === 'ar' ? note.notesAr : note.notes}"
                    </p>
                  </div>
                  
                  <div className="mt-2 flex items-center gap-1 text-[10px] text-primary/70 font-bold uppercase tracking-wider">
                     {getActionIcon(note.type)}
                     {note.type}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {mockFollowupNotes.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-sm text-muted-foreground">{t('activity.empty')}</p>
          </div>
        )}
      </div>
      
      <div className="p-4 border-t bg-muted/20">
         <button className="w-full py-2 text-xs font-bold text-muted-foreground hover:text-primary transition-colors border border-border rounded-lg bg-background">
            {t('nav.followup')}
         </button>
      </div>
    </div>
  );
}
