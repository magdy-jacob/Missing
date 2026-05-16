'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/hooks/useLanguage';
import { X, Save, User, MessageSquare, Phone, MapPin, CheckCircle2, AlertTriangle, FileText, History, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';
import { mockServants } from '@/lib/mock-data';
import { showAlert } from '@/lib/alerts';
import Swal from 'sweetalert2';

interface AddFollowupModalProps {
  isOpen: boolean;
  onClose: () => void;
  personName: string;
}

export function AddFollowupModal({ isOpen, onClose, personName }: AddFollowupModalProps) {
  const { t, language, isRTL } = useLanguage();
  const [isSuccess, setIsSuccess] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    type: 'visit' as 'visit' | 'call' | 'message',
    notes: '',
    date: new Date().toISOString().split('T')[0],
    isHighPriority: false,
  });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const result = await Swal.fire({
      title: language === 'ar' ? 'هل أنت متأكد؟' : 'Are you sure?',
      text: language === 'ar' ? 'هل تريد حفظ بيانات الافتقاد؟' : 'Do you want to save the follow-up details?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: language === 'ar' ? 'نعم، احفظ' : 'Yes, save',
      cancelButtonText: language === 'ar' ? 'إلغاء' : 'Cancel',
      confirmButtonColor: '#4A235A',
      cancelButtonColor: '#d33',
      customClass: {
        popup: 'rounded-3xl',
        confirmButton: 'rounded-xl px-6 py-2 font-bold',
        cancelButton: 'rounded-xl px-6 py-2 font-bold'
      }
    });

    if (result.isConfirmed) {
      setIsSuccess(true);
      showAlert(
        language === 'ar' ? 'تم الحفظ!' : 'Saved!',
        language === 'ar' ? 'تم تسجيل الافتقاد بنجاح.' : 'Follow-up logged successfully.',
        'success',
        language
      );

      setTimeout(() => {
        onClose();
        setIsSuccess(false);
        setFormData({ type: 'visit', notes: '', date: new Date().toISOString().split('T')[0], isHighPriority: false });
      }, 1000);
    }
  };

  if (!isOpen) return null;

  const interactionTypes = [
    { id: 'visit', label: language === 'ar' ? 'زيارة منزلية' : 'Home Visit', icon: MapPin, color: 'text-blue-500', bg: 'bg-blue-50' },
    { id: 'call', label: language === 'ar' ? 'مكالمة هاتفية' : 'Phone Call', icon: Phone, color: 'text-green-500', bg: 'bg-green-50' },
    { id: 'message', label: language === 'ar' ? 'رسالة نصية' : 'Message', icon: MessageSquare, color: 'text-purple-500', bg: 'bg-purple-50' },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-card rounded-[2.5rem] shadow-2xl overflow-hidden border border-border/50 flex flex-col"
        >
          {isSuccess ? (
            <div className="p-20 text-center space-y-4">
              <div className="w-20 h-20 bg-success-500 rounded-full flex items-center justify-center text-white mx-auto shadow-lg shadow-success-500/20">
                <CheckCircle2 size={48} />
              </div>
              <h2 className="text-2xl font-black text-foreground">{t('common.save')}!</h2>
              <p className="text-muted-foreground">{language === 'ar' ? 'تم تسجيل الافتقاد بنجاح' : 'Follow-up logged successfully'}</p>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="p-6 border-b flex items-center justify-between bg-secondary/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                    <MessageSquare size={24} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-foreground">{language === 'ar' ? 'تسجيل افتقاد جديد' : 'New Follow-up'}</h2>
                    <p className="text-xs text-muted-foreground font-medium mt-0.5">{language === 'ar' ? 'بخصوص: ' : 'Regarding: '} {personName}</p>
                  </div>
                </div>
                <button onClick={onClose} className="p-2 rounded-full hover:bg-secondary text-muted-foreground transition-colors">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSave} className="p-8 space-y-6">
                {/* Interaction Type */}
                <div className="space-y-3">
                  <label className="text-sm font-bold text-muted-foreground flex items-center gap-2">
                    <History size={14} className="text-primary" />
                    {language === 'ar' ? 'نوع التواصل' : 'Interaction Type'}
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {interactionTypes.map(type => (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setFormData({...formData, type: type.id as any})}
                        className={cn(
                          "flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all",
                          formData.type === type.id 
                            ? "bg-primary text-white border-primary shadow-lg shadow-primary/20 scale-105" 
                            : "bg-secondary/30 text-muted-foreground border-transparent hover:bg-secondary/50"
                        )}
                      >
                        <type.icon size={20} />
                        <span className="text-[10px] font-black uppercase">{type.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Followup Date */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground flex items-center gap-2">
                      <Calendar size={14} className="text-primary" />
                      {t('forms.followup_date')}
                    </label>
                    <input 
                      type="date" 
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                      className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold"
                    />
                  </div>

                  {/* Priority Toggle */}
                  <div className="space-y-2 flex flex-col justify-end">
                    <div 
                      className={cn(
                        "h-12 flex items-center gap-3 px-4 rounded-2xl border transition-all cursor-pointer select-none",
                        formData.isHighPriority ? "bg-red-50 border-red-200 shadow-sm" : "bg-secondary/30 border-transparent hover:bg-secondary/50"
                      )}
                      onClick={() => setFormData({...formData, isHighPriority: !formData.isHighPriority})}
                    >
                      <div className={cn(
                        "w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-all",
                        formData.isHighPriority ? "bg-red-500 border-red-500 text-white" : "border-muted-foreground/30 bg-white"
                      )}>
                        {formData.isHighPriority && <CheckCircle2 size={12} />}
                      </div>
                      <div className={cn("flex items-center gap-2 font-bold text-[10px]", formData.isHighPriority ? "text-red-700" : "text-muted-foreground")}>
                        <AlertTriangle size={14} />
                        {language === 'ar' ? 'ضرورة قصوى' : 'High Priority'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-3">
                  <label className="text-sm font-bold text-muted-foreground flex items-center gap-2">
                    <FileText size={14} className="text-primary" />
                    {language === 'ar' ? 'الملاحظات' : 'Notes'}
                  </label>
                  <textarea 
                    required
                    value={formData.notes}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                    className="w-full h-32 p-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none font-medium"
                    placeholder={language === 'ar' ? 'اكتب تفاصيل الافتقاد هنا...' : 'Enter follow-up details here...'}
                  />
                </div>

                <div className="flex gap-4 pt-2">
                  <button type="button" onClick={onClose} className="flex-1 py-4 bg-secondary rounded-2xl font-bold transition-colors hover:bg-secondary/80">
                    {t('forms.cancel')}
                  </button>
                  <button 
                    type="submit" 
                    className="flex-1 py-4 bg-primary text-white rounded-2xl font-black shadow-xl shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
                  >
                    {t('forms.submit')}
                  </button>
                </div>
              </form>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
