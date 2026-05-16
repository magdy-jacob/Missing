'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Home, Phone, MessageSquare, AlertCircle, Calendar, Save, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/utils';
import Swal from 'sweetalert2';

interface PersonFollowupFormProps {
  personId: string;
  onSuccess?: () => void;
}

export function PersonFollowupForm({ personId, onSuccess }: PersonFollowupFormProps) {
  const { t, language, isRTL } = useLanguage();
  
  const [type, setType] = useState<'visit' | 'call' | 'message'>('visit');
  const [priority, setPriority] = useState<'high' | 'normal'>('normal');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (notes.length < 10) return;

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setNotes('');
      setType('visit');
      setPriority('normal');
      
      if (onSuccess) onSuccess();
      
      Swal.fire({
        title: language === 'ar' ? 'تم الحفظ بنجاح!' : 'Saved Successfully!',
        text: t('servant.followup.success'),
        icon: 'success',
        timer: 2000,
        showConfirmButton: false,
        background: 'hsl(var(--card))',
        color: 'hsl(var(--foreground))',
        iconColor: '#C9A84C',
        padding: '2rem',
        customClass: {
          popup: 'rounded-[2.5rem] border border-border/50 shadow-2xl',
          title: 'font-black text-2xl',
        }
      });
    }, 1000);
  };

  const types = [
    { id: 'visit', icon: Home, label: t('activity.visit'), labelAr: 'زيارة' },
    { id: 'call', icon: Phone, label: t('activity.call'), labelAr: 'اتصال' },
    { id: 'message', icon: MessageSquare, label: t('activity.message'), labelAr: 'رسالة' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border/50 rounded-[2rem] p-8 shadow-sm"
    >
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-primary/10 rounded-2xl text-primary">
          <Save size={24} />
        </div>
        <h2 className="text-2xl font-black text-foreground">
          {t('servant.followup.record_new')}
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Contact Type */}
        <div className="space-y-3">
          <label className="text-sm font-bold text-muted-foreground uppercase tracking-wider block px-1">
            {t('servant.followup.type')}
          </label>
          <div className="grid grid-cols-3 gap-3">
            {types.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setType(item.id as any)}
                className={cn(
                  "flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all",
                  type === item.id 
                    ? "bg-primary/10 border-primary text-primary shadow-inner" 
                    : "bg-secondary/50 border-transparent text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                <item.icon size={24} />
                <span className="text-sm font-bold">{language === 'ar' ? item.labelAr : item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Priority & Date */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <label className="text-sm font-bold text-muted-foreground uppercase tracking-wider block px-1">
              {t('servant.followup.priority')}
            </label>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setPriority('high')}
                className={cn(
                  "flex-1 py-3 px-4 rounded-xl border-2 font-bold transition-all flex items-center justify-center gap-2",
                  priority === 'high'
                    ? "bg-danger/10 border-danger text-danger"
                    : "bg-secondary/50 border-transparent text-muted-foreground hover:bg-secondary"
                )}
              >
                <AlertCircle size={18} />
                {t('servant.followup.priority.urgent')}
              </button>
              <button
                type="button"
                onClick={() => setPriority('normal')}
                className={cn(
                  "flex-1 py-3 px-4 rounded-xl border-2 font-bold transition-all flex items-center justify-center gap-2",
                  priority === 'normal'
                    ? "bg-primary/10 border-primary text-primary"
                    : "bg-secondary/50 border-transparent text-muted-foreground hover:bg-secondary"
                )}
              >
                <CheckCircle2 size={18} />
                {t('servant.followup.priority.normal')}
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-bold text-muted-foreground uppercase tracking-wider block px-1">
              {t('servant.followup.date')}
            </label>
            <div className="relative group">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" size={20} />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-secondary/50 border-2 border-transparent focus:border-primary/30 focus:bg-card focus:ring-4 focus:ring-primary/10 transition-all rounded-xl py-3 pl-12 pr-4 outline-none font-medium"
              />
            </div>
          </div>
        </div>

        {/* Notes */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <label className="text-sm font-bold text-muted-foreground uppercase tracking-wider">
              {t('profile.notes')}
            </label>
            <span className={cn(
              "text-xs font-bold",
              notes.length < 10 ? "text-danger" : "text-muted-foreground"
            )}>
              {notes.length}/500
            </span>
          </div>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value.slice(0, 500))}
            placeholder={t('servant.followup.notes_placeholder')}
            rows={4}
            className="w-full bg-secondary/50 border-2 border-transparent focus:border-primary/30 focus:bg-card focus:ring-4 focus:ring-primary/10 transition-all rounded-2xl p-4 outline-none resize-none font-medium text-lg leading-relaxed"
          />
          {notes.length > 0 && notes.length < 10 && (
            <p className="text-xs text-danger font-bold animate-pulse">
              * Min 10 characters required
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={notes.length < 10 || isSubmitting}
          className={cn(
            "w-full py-5 rounded-[1.5rem] font-black text-xl shadow-xl transition-all flex items-center justify-center gap-3",
            notes.length < 10 || isSubmitting
              ? "bg-muted text-muted-foreground cursor-not-allowed opacity-50"
              : "bg-primary text-primary-foreground hover:scale-[1.02] active:scale-[0.98] hover:shadow-primary/20"
          )}
        >
          {isSubmitting ? (
            <div className="h-6 w-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <Save size={24} />
              {t('servant.followup.save')}
            </>
          )}
        </button>
      </form>
    </motion.div>
  );
}
