'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/hooks/useLanguage';
import { X, ChevronRight, ChevronLeft, Save, User, FileText, CheckCircle2, MapPin, Briefcase, GraduationCap, Heart, Calendar, Mail, Cross, Users, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { showAlert } from '@/lib/alerts';
import Swal from 'sweetalert2';

interface AddServantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddServantModal({ isOpen, onClose }: AddServantModalProps) {
  const { t, language, isRTL } = useLanguage();
  const [step, setStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    nameAr: '',
    nameEn: '',
    phone: '',
    altPhone: '',
    email: '',
    avatarInitials: '',
    avatarColor: '#4F46E5',
    gender: 'male' as 'male' | 'female',
    birthDate: '',
    maritalStatus: 'single' as 'single' | 'married' | 'widowed',
    neighborhoodAr: '',
    addressAr: '',
    jobAr: '',
    educationAr: '',
    churchNameAr: '',
    transportationMethodAr: '',
    hobbiesAr: '',
    schoolNameAr: '',
    degreeAr: '',
    universityMajorAr: '',
    servesInMinistry: false,
    ministryNameAr: '',
    servedInServiceAr: '',
    familyCount: 0,
    parentalRelationshipAr: '',
    comesWithFamily: false,
    takesRegularMedication: false,
    medicationDetailsAr: '',
    confessionFatherNameAr: '',
    lastConfessionDate: '',
    lastFollowupDate: '',
    attendsFridayMass: false,
    notesAr: '',
    joinDate: new Date().toISOString().split('T')[0],
    assignedCount: 0,
    visitedCount: 0,
    pendingCount: 0,
    overdueCount: 0,
  });

  const steps = [
    { id: 1, title: language === 'ar' ? 'الأساسية' : 'Basic', icon: User },
    { id: 2, title: language === 'ar' ? 'الاتصال' : 'Contact', icon: MapPin },
    { id: 3, title: language === 'ar' ? 'الدراسة' : 'Education', icon: GraduationCap },
    { id: 4, title: language === 'ar' ? 'الخدمة' : 'Service', icon: ShieldCheck },
    { id: 5, title: language === 'ar' ? 'الروحيات' : 'Spiritual', icon: Cross },
  ];

  const handleSave = async () => {
    const result = await Swal.fire({
      title: language === 'ar' ? 'هل أنت متأكد؟' : 'Are you sure?',
      text: language === 'ar' ? 'هل تريد حفظ بيانات الخادم الجديد؟' : 'Do you want to save the new servant details?',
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
        language === 'ar' ? 'تم إضافة الخادم بنجاح.' : 'Servant added successfully.',
        'success',
        language
      );

      setTimeout(() => {
        onClose();
        // Reset
        setStep(1);
        setIsSuccess(false);
        setFormData({
          nameAr: '', nameEn: '', phone: '', altPhone: '', email: '',
          avatarInitials: '', avatarColor: '#4F46E5', gender: 'male', birthDate: '',
          maritalStatus: 'single', neighborhoodAr: '', addressAr: '', jobAr: '',
          educationAr: '', churchNameAr: '', transportationMethodAr: '', hobbiesAr: '',
          schoolNameAr: '', degreeAr: '', universityMajorAr: '', servesInMinistry: false,
          ministryNameAr: '', servedInServiceAr: '', familyCount: 0, parentalRelationshipAr: '',
          comesWithFamily: false, takesRegularMedication: false, medicationDetailsAr: '',
          confessionFatherNameAr: '', lastConfessionDate: '', lastFollowupDate: '',
          attendsFridayMass: false, notesAr: '', joinDate: new Date().toISOString().split('T')[0],
          assignedCount: 0, visitedCount: 0, pendingCount: 0, overdueCount: 0,
        });
      }, 1000);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-card rounded-[2.5rem] shadow-2xl overflow-hidden border border-border/50 flex flex-col max-h-[90vh]"
        >
          {isSuccess ? (
            <div className="p-20 text-center space-y-4">
              <div className="w-20 h-20 bg-success-500 rounded-full flex items-center justify-center text-white mx-auto shadow-lg shadow-success-500/20">
                <CheckCircle2 size={48} />
              </div>
              <h2 className="text-2xl font-black text-foreground">{language === 'ar' ? 'تمت الإضافة!' : 'Added!'}</h2>
              <p className="text-muted-foreground">{language === 'ar' ? 'تمت إضافة الخادم الجديد بنجاح.' : 'New servant has been added successfully.'}</p>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="p-6 border-b flex items-center justify-between bg-secondary/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                    <User size={24} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-foreground">{language === 'ar' ? 'إضافة خادم جديد' : 'Add New Servant'}</h2>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-0.5">أدخل كافة التفاصيل لضمان دقة البيانات</p>
                  </div>
                </div>
                <button onClick={onClose} className="p-2 rounded-full hover:bg-secondary text-muted-foreground transition-colors">
                  <X size={20} />
                </button>
              </div>

              {/* Stepper */}
              <div className="px-6 py-4 flex items-center justify-between border-b bg-secondary/10 overflow-x-auto no-scrollbar">
                {steps.map((s, index) => (
                  <React.Fragment key={s.id}>
                    <div className="flex flex-col items-center gap-2 min-w-[80px]">
                      <div className={cn(
                        "w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-500",
                        step === s.id 
                          ? "bg-primary text-white shadow-xl shadow-primary/30 scale-110" 
                          : step > s.id 
                            ? "bg-success-500 text-white" 
                            : "bg-muted text-muted-foreground"
                      )}>
                        <s.icon size={18} />
                      </div>
                      <span className={cn("text-[8px] font-bold uppercase tracking-wider text-center", step === s.id ? "text-primary" : "text-muted-foreground")}>
                        {s.title}
                      </span>
                    </div>
                    {index < steps.length - 1 && (
                      <div className={cn("flex-1 min-w-[20px] h-[2px] mx-2 -mt-5 transition-all duration-700 rounded-full", step > s.id ? "bg-success-500" : "bg-muted")} />
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Form Area */}
              <div className="p-8 overflow-y-auto flex-1">
                {step === 1 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">الاسم (عربي)</label>
                      <input type="text" value={formData.nameAr} onChange={(e) => setFormData({...formData, nameAr: e.target.value})} className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">الاسم (إنجليزي)</label>
                      <input type="text" value={formData.nameEn} onChange={(e) => setFormData({...formData, nameEn: e.target.value})} className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">الجنس</label>
                      <select value={formData.gender} onChange={(e) => setFormData({...formData, gender: e.target.value as any})} className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 font-bold">
                        <option value="male">ذكر</option>
                        <option value="female">أنثى</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">الحالة الاجتماعية</label>
                      <select value={formData.maritalStatus} onChange={(e) => setFormData({...formData, maritalStatus: e.target.value as any})} className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 font-bold">
                        <option value="single">أعزب/آنسة</option>
                        <option value="married">متزوج/ة</option>
                        <option value="widowed">أرمل/ة</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">تاريخ الميلاد</label>
                      <input type="date" value={formData.birthDate} onChange={(e) => setFormData({...formData, birthDate: e.target.value})} className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">تاريخ الانضمام</label>
                      <input type="date" value={formData.joinDate} onChange={(e) => setFormData({...formData, joinDate: e.target.value})} className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Avatar Initials</label>
                      <input type="text" value={formData.avatarInitials} onChange={(e) => setFormData({...formData, avatarInitials: e.target.value})} className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 font-bold" placeholder="M.Y" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Avatar Color</label>
                      <input type="color" value={formData.avatarColor} onChange={(e) => setFormData({...formData, avatarColor: e.target.value})} className="w-full h-12 rounded-2xl border bg-secondary/30 font-bold cursor-pointer" />
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">رقم الموبايل</label>
                      <input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">رقم موبايل آخر</label>
                      <input type="tel" value={formData.altPhone} onChange={(e) => setFormData({...formData, altPhone: e.target.value})} className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2 col-span-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">البريد الإلكتروني</label>
                      <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">المنطقة</label>
                      <input type="text" value={formData.neighborhoodAr} onChange={(e) => setFormData({...formData, neighborhoodAr: e.target.value})} className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">العنوان</label>
                      <input type="text" value={formData.addressAr} onChange={(e) => setFormData({...formData, addressAr: e.target.value})} className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2 col-span-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">الوظيفة</label>
                      <input type="text" value={formData.jobAr} onChange={(e) => setFormData({...formData, jobAr: e.target.value})} className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 font-bold" />
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">المرحلة التعليمية</label>
                      <input type="text" value={formData.educationAr} onChange={(e) => setFormData({...formData, educationAr: e.target.value})} className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">اسم المدرسة/الكلية</label>
                      <input type="text" value={formData.schoolNameAr} onChange={(e) => setFormData({...formData, schoolNameAr: e.target.value})} className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">الشهادة</label>
                      <input type="text" value={formData.degreeAr} onChange={(e) => setFormData({...formData, degreeAr: e.target.value})} className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">التخصص (للجامعة)</label>
                      <input type="text" value={formData.universityMajorAr} onChange={(e) => setFormData({...formData, universityMajorAr: e.target.value})} className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2 col-span-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">الهوايات</label>
                      <input type="text" value={formData.hobbiesAr} onChange={(e) => setFormData({...formData, hobbiesAr: e.target.value})} className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 font-bold" />
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="grid gap-6 sm:grid-cols-2">
                    <div className="flex items-center gap-4 h-12">
                      <label className="text-xs font-bold text-muted-foreground uppercase">بيخدم حالياً؟</label>
                      <input type="checkbox" checked={formData.servesInMinistry} onChange={(e) => setFormData({...formData, servesInMinistry: e.target.checked})} className="w-6 h-6 rounded border-primary text-primary focus:ring-primary" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">اسم الخدمة</label>
                      <input type="text" value={formData.ministryNameAr} onChange={(e) => setFormData({...formData, ministryNameAr: e.target.value})} className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 font-bold disabled:opacity-50" disabled={!formData.servesInMinistry} />
                    </div>
                    <div className="space-y-2 col-span-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">بيتخدم في خدمة إيه؟</label>
                      <input type="text" value={formData.servedInServiceAr} onChange={(e) => setFormData({...formData, servedInServiceAr: e.target.value})} className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">عدد أفراد الأسرة</label>
                      <input type="number" value={formData.familyCount} onChange={(e) => setFormData({...formData, familyCount: parseInt(e.target.value)})} className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">علاقة الأب بالأم</label>
                      <input type="text" value={formData.parentalRelationshipAr} onChange={(e) => setFormData({...formData, parentalRelationshipAr: e.target.value})} className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="flex items-center gap-4 h-12">
                      <label className="text-xs font-bold text-muted-foreground uppercase">بيجي الكنيسة مع الأسرة؟</label>
                      <input type="checkbox" checked={formData.comesWithFamily} onChange={(e) => setFormData({...formData, comesWithFamily: e.target.checked})} className="w-6 h-6 rounded border-primary text-primary focus:ring-primary" />
                    </div>
                    <div className="flex items-center gap-4 h-12">
                      <label className="text-xs font-bold text-muted-foreground uppercase">علاج منتظم؟</label>
                      <input type="checkbox" checked={formData.takesRegularMedication} onChange={(e) => setFormData({...formData, takesRegularMedication: e.target.checked})} className="w-6 h-6 rounded border-primary text-primary focus:ring-primary" />
                    </div>
                    <div className="space-y-2 col-span-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">تفاصيل العلاج</label>
                      <input type="text" value={formData.medicationDetailsAr} onChange={(e) => setFormData({...formData, medicationDetailsAr: e.target.value})} className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 font-bold disabled:opacity-50" disabled={!formData.takesRegularMedication} />
                    </div>
                  </motion.div>
                )}

                {step === 5 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">أب الاعتراف</label>
                      <input type="text" value={formData.confessionFatherNameAr} onChange={(e) => setFormData({...formData, confessionFatherNameAr: e.target.value})} className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">آخر اعتراف</label>
                      <input type="date" value={formData.lastConfessionDate} onChange={(e) => setFormData({...formData, lastConfessionDate: e.target.value})} className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">آخر افتقاد له</label>
                      <input type="date" value={formData.lastFollowupDate} onChange={(e) => setFormData({...formData, lastFollowupDate: e.target.value})} className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="flex items-center gap-4 h-12">
                      <label className="text-xs font-bold text-muted-foreground uppercase">يحضر قداس الجمعة؟</label>
                      <input type="checkbox" checked={formData.attendsFridayMass} onChange={(e) => setFormData({...formData, attendsFridayMass: e.target.checked})} className="w-6 h-6 rounded border-primary text-primary focus:ring-primary" />
                    </div>
                    <div className="space-y-2 col-span-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">ملاحظات إضافية</label>
                      <textarea value={formData.notesAr} onChange={(e) => setFormData({...formData, notesAr: e.target.value})} className="w-full h-32 p-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 resize-none font-medium" />
                    </div>
                    
                    <div className="col-span-2 pt-6 border-t mt-4">
                      <h4 className="text-xs font-black text-primary uppercase mb-6 tracking-widest">إحصائيات الخدمة الابتدائية</h4>
                      <div className="grid grid-cols-4 gap-4">
                        {[
                          { label: 'الموكلين', key: 'assignedCount' },
                          { label: 'زيارات', key: 'visitedCount' },
                          { label: 'انتظار', key: 'pendingCount' },
                          { label: 'متأخر', key: 'overdueCount' }
                        ].map((stat) => (
                          <div key={stat.key} className="space-y-1">
                            <label className="text-[10px] font-bold text-muted-foreground uppercase">{stat.label}</label>
                            <input type="number" value={(formData as any)[stat.key]} onChange={(e) => setFormData({...formData, [stat.key]: parseInt(e.target.value)})} className="w-full h-10 px-3 rounded-xl border bg-secondary/20 font-bold text-center" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Footer */}
              <div className="p-8 border-t bg-secondary/10 flex items-center justify-between">
                <button 
                  onClick={() => step > 1 ? setStep(step - 1) : onClose()}
                  className="flex items-center gap-2 px-8 py-3.5 rounded-2xl border bg-background text-sm font-bold text-muted-foreground hover:text-foreground transition-all"
                >
                  {isRTL ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                  {step === 1 ? t('modal.cancel') : t('modal.back')}
                </button>

                <button 
                  onClick={() => step < 5 ? setStep(step + 1) : handleSave()}
                  className="flex items-center gap-2 px-10 py-3.5 rounded-2xl bg-primary text-white text-sm font-black shadow-xl shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  {step === 5 ? (
                    <>
                      <Save size={18} />
                      {t('modal.save')}
                    </>
                  ) : (
                    <>
                      {t('modal.next')}
                      {isRTL ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
                    </>
                  )}
                </button>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
