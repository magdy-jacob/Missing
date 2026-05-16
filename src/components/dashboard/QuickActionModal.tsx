'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  UserPlus, 
  CalendarCheck, 
  UserRoundPlus, 
  CheckCircle2, 
  User, 
  Phone, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Heart, 
  Calendar,
  Users,
  ShieldCheck,
  AlertTriangle
} from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/utils';
import { mockPeople, mockServants } from '@/lib/mock-data';

interface QuickActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'add-person' | 'log-followup' | 'log-servant-followup' | null;
}

export function QuickActionModal({ isOpen, onClose, type }: QuickActionModalProps) {
  const { t, language, isRTL } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [personSearch, setPersonSearch] = useState('');
  const [isHighPriority, setIsHighPriority] = useState(false);

  if (!isOpen || !type) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 2000);
    }, 1500);
  };

  const titles = {
    'add-person': t('quick_actions.add_person'),
    'log-followup': t('quick_actions.add_followup'),
    'log-servant-followup': language === 'ar' ? "تسجيل افتقاد خادم" : "Log Servant Follow-up",
  };

  const icons = {
    'add-person': <UserPlus size={24} />,
    'log-followup': <CalendarCheck size={24} />,
    'log-servant-followup': <ShieldCheck size={24} />,
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl bg-card rounded-[2.5rem] shadow-2xl overflow-hidden border border-border/50 flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="p-6 bg-secondary/30 border-b border-border/50 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                {icons[type]}
              </div>
              <h3 className="text-xl font-bold">{titles[type]}</h3>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-secondary rounded-full transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Form - Scrollable Body */}
          <div className="overflow-y-auto flex-1 p-8">
            <form id="quick-action-form" onSubmit={handleSubmit} className="space-y-8">
              {isSuccess ? (
                <div className="py-20 text-center space-y-4">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-24 h-24 bg-success-500 rounded-full flex items-center justify-center text-white mx-auto shadow-lg shadow-success-500/20"
                  >
                    <CheckCircle2 size={56} />
                  </motion.div>
                  <h4 className="text-3xl font-black">{t('common.save')}!</h4>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {(type === 'log-followup' || type === 'log-servant-followup') ? (
                      <div className="md:col-span-2 space-y-6">
                        <FormField label={type === 'log-servant-followup' ? (language === 'ar' ? 'اختر الخادم' : 'Select Servant') : t('forms.select_person')} icon={<User size={14}/>}>
                          <div className="space-y-2">
                            <input 
                              type="text" 
                              placeholder={language === 'ar' ? "ابحث عن الاسم..." : "Search name..."}
                              className="w-full px-5 py-2 text-sm bg-secondary/30 border border-border/50 rounded-xl outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                              value={personSearch}
                              onChange={(e) => setPersonSearch(e.target.value)}
                            />
                            <select className="w-full px-5 py-3 bg-secondary/50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 appearance-none cursor-pointer">
                              {(type === 'log-servant-followup' ? mockServants : mockPeople)
                                .filter(p => 
                                  (language === 'ar' ? p.nameAr : p.nameEn).toLowerCase().includes(personSearch.toLowerCase()) ||
                                  p.phone.includes(personSearch)
                                )
                                .map(p => (
                                  <option key={p.id} value={p.id}>{language === 'ar' ? p.nameAr : p.nameEn}</option>
                                ))
                              }
                            </select>
                          </div>
                        </FormField>
                        <FormField label={t('forms.followup_method')} icon={<CalendarCheck size={14}/>}>
                          <select className="w-full px-5 py-3 bg-secondary/50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 appearance-none cursor-pointer">
                            <option value="call">{t('reports.activity.calls')}</option>
                            <option value="visit">{t('reports.activity.visits')}</option>
                            <option value="message">{t('reports.activity.messages')}</option>
                          </select>
                        </FormField>
                        <FormField label={t('forms.followup_date')} icon={<Calendar size={14}/>}>
                           <input type="date" defaultValue={new Date().toISOString().split('T')[0]} className="w-full px-5 py-3 bg-secondary/50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20"/>
                        </FormField>

                        <div 
                          className={cn(
                            "md:col-span-1 flex items-center gap-3 p-4 rounded-2xl border transition-all cursor-pointer select-none",
                            isHighPriority ? "bg-red-50 border-red-200 shadow-sm" : "bg-secondary/30 border-transparent hover:bg-secondary/50"
                          )}
                          onClick={() => setIsHighPriority(!isHighPriority)}
                        >
                          <div className={cn(
                            "w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all",
                            isHighPriority ? "bg-red-500 border-red-500 text-white" : "border-muted-foreground/30 bg-white"
                          )}>
                            {isHighPriority && <CheckCircle2 size={14} />}
                          </div>
                          <div className={cn("flex items-center gap-2 font-bold text-sm", isHighPriority ? "text-red-700" : "text-muted-foreground")}>
                            <AlertTriangle size={16} />
                            {language === 'ar' ? 'ضرورة قصوى / حالة عاجلة' : 'High Priority / Urgent'}
                          </div>
                        </div>

                        <FormField label={t('forms.notes')} icon={<CalendarCheck size={14}/>}>
                          <textarea 
                            rows={4}
                            className="w-full px-5 py-3 bg-secondary/50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                            placeholder="..."
                          />
                        </FormField>
                      </div>
                    ) : (
                      <>
                        {/* Common Personal Fields for Person & Servant */}
                        <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                          <FormField label={t('forms.full_name')} icon={<User size={14}/>}>
                             <input type="text" required className="w-full px-5 py-3 bg-secondary/50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20" dir="rtl"/>
                          </FormField>
                          <FormField label={t('forms.full_name_en')} icon={<User size={14}/>}>
                             <input type="text" className="w-full px-5 py-3 bg-secondary/50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20" dir="ltr"/>
                          </FormField>
                        </div>

                        <FormField label={t('forms.phone')} icon={<Phone size={14}/>}>
                           <input type="tel" required className="w-full px-5 py-3 bg-secondary/50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20"/>
                        </FormField>
                        <FormField label={t('forms.gender')} icon={<User size={14}/>}>
                          <select className="w-full px-5 py-3 bg-secondary/50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 appearance-none cursor-pointer">
                            <option value="male">{t('gender.male')}</option>
                            <option value="female">{t('gender.female')}</option>
                          </select>
                        </FormField>

                        <FormField label={t('forms.birth_date')} icon={<Calendar size={14}/>}>
                           <input type="date" className="w-full px-5 py-3 bg-secondary/50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20"/>
                        </FormField>
                        <FormField label={t('forms.marital_status')} icon={<Heart size={14}/>}>
                          <select className="w-full px-5 py-3 bg-secondary/50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 appearance-none cursor-pointer">
                            <option value="single">{t('marital.single')}</option>
                            <option value="married">{t('marital.married')}</option>
                            <option value="widowed">{t('marital.widowed')}</option>
                            <option value="divorced">{t('marital.divorced')}</option>
                          </select>
                        </FormField>

                        <div className="md:col-span-2 h-px bg-border/30 my-2" />

                        <FormField label={t('forms.address')} icon={<MapPin size={14}/>}>
                           <input type="text" className="w-full px-5 py-3 bg-secondary/50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20"/>
                        </FormField>
                        <FormField label={t('forms.neighborhood')} icon={<MapPin size={14}/>}>
                           <input type="text" className="w-full px-5 py-3 bg-secondary/50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20"/>
                        </FormField>

                        <FormField label={t('forms.job')} icon={<Briefcase size={14}/>}>
                           <input type="text" className="w-full px-5 py-3 bg-secondary/50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20"/>
                        </FormField>
                        <FormField label={t('forms.education')} icon={<GraduationCap size={14}/>}>
                           <input type="text" className="w-full px-5 py-3 bg-secondary/50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20"/>
                        </FormField>

                        <FormField label={t('forms.spiritual_father')} icon={<ShieldCheck size={14}/>}>
                           <input type="text" className="w-full px-5 py-3 bg-secondary/50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20"/>
                        </FormField>

                        <div className="md:col-span-2 h-px bg-border/30 my-2" />

                        {/* New Section: Service Info */}
                        <FormField label={t('forms.serves_in')} icon={<Users size={14}/>}>
                           <input type="text" className="w-full px-5 py-3 bg-secondary/50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20" placeholder="e.g. Nursery, Youth..."/>
                        </FormField>
                        <FormField label={t('forms.served_by')} icon={<ShieldCheck size={14}/>}>
                          <select 
                            className="w-full px-5 py-3 bg-secondary/50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 appearance-none cursor-pointer"
                          >
                            <option value="admin">{language === 'ar' ? 'مجدي يعقوب (Admin)' : 'Magdy Jacob (Admin)'}</option>
                            {type === 'add-person' && (
                              <>
                                <option value="">{t('people.filter.all')}</option>
                                {mockServants.map(s => (
                                  <option key={s.id} value={s.id}>{language === 'ar' ? s.nameAr : s.nameEn}</option>
                                ))}
                              </>
                            )}
                          </select>
                        </FormField>

                      </>
                    )}
                  </div>
                </>
              )}
            </form>
          </div>

          {/* Footer - Actions */}
          {!isSuccess && (
            <div className="p-6 bg-secondary/30 border-t border-border/50 flex gap-4 shrink-0">
              <button 
                type="button"
                onClick={onClose}
                className="flex-1 px-6 py-4 rounded-2xl font-bold bg-background text-foreground hover:bg-muted transition-colors border border-border/50"
              >
                {t('forms.cancel')}
              </button>
              <button 
                form="quick-action-form"
                type="submit"
                disabled={isSubmitting}
                className="flex-1 px-6 py-4 rounded-2xl font-black bg-primary text-primary-foreground shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
              >
                {isSubmitting ? (
                  <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto" />
                ) : t('forms.submit')}
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

function FormField({ label, icon, children }: { label: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-bold text-muted-foreground flex items-center gap-2">
        {icon}
        {label}
      </label>
      {children}
    </div>
  );
}
