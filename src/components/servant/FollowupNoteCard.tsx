'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Home, Phone, MessageSquare, AlertCircle, Edit2, Calendar, User, Trash2 } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { CURRENT_SERVANT_ID, CURRENT_PRIEST_ID } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import type { FollowupNote } from '@/types';
import { showAlert } from '@/lib/alerts';

interface FollowupNoteCardProps {
  note: FollowupNote;
  index: number;
}

export function FollowupNoteCard({ note, index }: FollowupNoteCardProps) {
  const { t, language } = useLanguage();
  const isOwnNote = note.servantId === CURRENT_SERVANT_ID || note.servantId === CURRENT_PRIEST_ID;

  const typeIcons = {
    visit: { icon: Home, color: 'text-green-500', bg: 'bg-green-500/10' },
    call: { icon: Phone, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    message: { icon: MessageSquare, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
    prayer: { icon: AlertCircle, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    sacrament: { icon: Star, color: 'text-gold', bg: 'bg-gold/10' },
    crisis: { icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-500/10' },
  } as any;

  const typeInfo = typeIcons[note.type] || typeIcons.visit;
  const TypeIcon = typeInfo.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className={cn(
        "relative pl-8 pb-12 border-l-2 last:pb-0 last:border-transparent",
        isOwnNote ? "border-primary/30" : "border-border/30"
      )}
    >
      {/* Timeline Bullet */}
      <div className={cn(
        "absolute left-[-11px] top-0 w-5 h-5 rounded-full border-4 border-background shadow-sm transition-transform hover:scale-150",
        isOwnNote ? "bg-primary" : "bg-muted-foreground/30"
      )} />

      <div className={cn(
        "p-6 rounded-3xl border transition-all hover:shadow-md group",
        isOwnNote 
          ? "bg-card border-primary/20 shadow-primary/5" 
          : "bg-muted/10 border-border/50 opacity-80"
      )}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className={cn("p-2 rounded-xl", typeInfo.bg, typeInfo.color)}>
              <TypeIcon size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase tracking-tighter text-muted-foreground">
                  {new Date(note.date).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
                {note.priority === 'high' && (
                  <span className="bg-danger/10 text-danger text-[10px] font-black px-2 py-0.5 rounded-full uppercase">
                    {t('servant.followup.priority.urgent')}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1 text-sm font-bold text-foreground">
                <User size={14} className="text-muted-foreground" />
                {language === 'ar' ? note.servantNameAr : note.servantNameEn}
                {isOwnNote && (
                   <span className="ml-1 text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded italic">
                     {t('nav.settings')}
                   </span>
                )}
              </div>
            </div>
          </div>

          {isOwnNote && (
            <div className="flex gap-2 self-end sm:self-auto opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={() => {
                  showAlert(
                    language === 'ar' ? 'تعديل الملاحظة' : 'Edit Note',
                    language === 'ar' ? 'نموذج تعديل الملاحظة قيد التطوير' : 'The edit note form is under development',
                    'info',
                    language
                  );
                }}
                className="p-2 bg-secondary/50 rounded-xl text-muted-foreground hover:bg-primary/10 hover:text-primary transition-all"
                title={language === 'ar' ? 'تعديل' : 'Edit'}
              >
                <Edit2 size={18} />
              </button>
              <button 
                onClick={() => {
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
                }}
                className="p-2 bg-red-500/5 rounded-xl text-red-500/50 hover:bg-red-500/10 hover:text-red-500 transition-all"
                title={language === 'ar' ? 'حذف' : 'Delete'}
              >
                <Trash2 size={18} />
              </button>
            </div>
          )}
        </div>

        <p className="text-foreground/90 leading-relaxed font-medium">
          {language === 'ar' ? (note.notesAr || note.notes) : note.notes}
        </p>
      </div>
    </motion.div>
  );
}

// Dummy Star component for sacrament
function Star({ size, className }: { size: number, className?: string }) {
  return <AlertCircle size={size} className={className} />; // Fallback
}
