'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/hooks/useLanguage';
import { X, ChevronRight, ChevronLeft, Save, User, ShieldCheck, FileText, CheckCircle2, MapPin, Briefcase, GraduationCap, Heart, Calendar, Mail, Cross, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Servant } from '@/types';
import { showAlert } from '@/lib/alerts';
import Swal from 'sweetalert2';

interface EditServantModalProps {
  isOpen: boolean;
  onClose: () => void;
  servant: Servant;
}

export function EditServantModal({ isOpen, onClose, servant }: EditServantModalProps) {
  const { t, language, isRTL } = useLanguage();
  const [step, setStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    nameAr: servant.nameAr,
    nameEn: servant.nameEn,
    phone: servant.phone,
    altPhone: servant.altPhone || '',
    email: servant.email || '',
    avatarInitials: servant.avatarInitials,
    avatarColor: servant.avatarColor,
    gender: servant.gender || 'male',
    birthDate: servant.birthDate || '',
    maritalStatus: servant.maritalStatus || 'single',
    neighborhoodAr: servant.neighborhoodAr || '',
    neighborhoodEn: servant.neighborhood || '',
    addressAr: servant.addressAr || '',
    addressEn: servant.address || '',
    jobAr: servant.jobAr || '',
    jobEn: servant.job || '',
    educationAr: servant.educationAr || '',
    educationEn: servant.education || '',
    churchNameAr: servant.churchNameAr || '',
    churchNameEn: servant.churchNameEn || '',
    transportationMethodAr: servant.transportationMethodAr || '',
    hobbiesAr: servant.hobbiesAr || '',
    schoolNameAr: servant.schoolNameAr || '',
    degreeAr: servant.degreeAr || '',
    universityMajorAr: servant.universityMajorAr || '',
    servesInMinistry: servant.servesInMinistry || false,
    ministryNameAr: servant.ministryNameAr || '',
    servedInServiceAr: servant.servedInServiceAr || '',
    familyCount: servant.familyCount || 0,
    parentalRelationshipAr: servant.parentalRelationshipAr || '',
    comesWithFamily: servant.comesWithFamily || false,
    takesRegularMedication: servant.takesRegularMedication || false,
    medicationDetailsAr: servant.medicationDetailsAr || '',
    confessionFatherNameAr: servant.confessionFatherNameAr || '',
    lastConfessionDate: servant.lastConfessionDate || '',
    lastFollowupDate: servant.lastFollowupDate || '',
    attendsFridayMass: servant.attendsFridayMass || false,
    notesAr: servant.notesAr || '',
    joinDate: servant.joinDate || '',
    assignedCount: servant.assignedCount || 0,
    visitedCount: servant.visitedCount || 0,
    pendingCount: servant.pendingCount || 0,
    overdueCount: servant.overdueCount || 0,
  });

  useEffect(() => {
    if (isOpen) {
      setFormData({
        nameAr: servant.nameAr,
        nameEn: servant.nameEn,
        phone: servant.phone,
        altPhone: servant.altPhone || '',
        email: servant.email || '',
        avatarInitials: servant.avatarInitials,
        avatarColor: servant.avatarColor,
        gender: servant.gender || 'male',
        birthDate: servant.birthDate || '',
        maritalStatus: servant.maritalStatus || 'single',
        neighborhoodAr: servant.neighborhoodAr || '',
        neighborhoodEn: servant.neighborhood || '',
        addressAr: servant.addressAr || '',
        addressEn: servant.address || '',
        jobAr: servant.jobAr || '',
        jobEn: servant.job || '',
        educationAr: servant.educationAr || '',
        educationEn: servant.education || '',
        churchNameAr: servant.churchNameAr || '',
        churchNameEn: servant.churchNameEn || '',
        transportationMethodAr: servant.transportationMethodAr || '',
        hobbiesAr: servant.hobbiesAr || '',
        schoolNameAr: servant.schoolNameAr || '',
        degreeAr: servant.degreeAr || '',
        universityMajorAr: servant.universityMajorAr || '',
        servesInMinistry: servant.servesInMinistry || false,
        ministryNameAr: servant.ministryNameAr || '',
        servedInServiceAr: servant.servedInServiceAr || '',
        familyCount: servant.familyCount || 0,
        parentalRelationshipAr: servant.parentalRelationshipAr || '',
        comesWithFamily: servant.comesWithFamily || false,
        takesRegularMedication: servant.takesRegularMedication || false,
        medicationDetailsAr: servant.medicationDetailsAr || '',
        confessionFatherNameAr: servant.confessionFatherNameAr || '',
        lastConfessionDate: servant.lastConfessionDate || '',
        lastFollowupDate: servant.lastFollowupDate || '',
        attendsFridayMass: servant.attendsFridayMass || false,
        notesAr: servant.notesAr || '',
        joinDate: servant.joinDate || '',
        assignedCount: servant.assignedCount || 0,
        visitedCount: servant.visitedCount || 0,
        pendingCount: servant.pendingCount || 0,
        overdueCount: servant.overdueCount || 0,
      });
      setStep(1);
      setIsSuccess(false);
    }
  }, [isOpen, servant]);

  const steps = [
    { id: 1, title: 'الأساسية', icon: User },
    { id: 2, title: 'الاتصال', icon: MapPin },
    { id: 3, title: 'الدراسة والكنيسة', icon: GraduationCap },
    { id: 4, title: 'الخدمة والصحة', icon: ShieldCheck },
    { id: 5, title: 'الروحيات', icon: Cross },
  ];

  const handleSave = async () => {
    const result = await Swal.fire({
      title: language === 'ar' ? 'هل أنت متأكد؟' : 'Are you sure?',
      text: language === 'ar' ? 'هل تريد حفظ تعديلات بيانات الخادم؟' : 'Do you want to save the servant data changes?',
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
        language === 'ar' ? 'تم التعديل!' : 'Updated!',
        language === 'ar' ? 'تم تحديث بيانات الخادم بنجاح.' : 'Servant data updated successfully.',
        'success',
        language
      );
      
      setTimeout(() => {
        onClose();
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
              <h2 className="text-2xl font-black text-foreground">{t('common.save')}!</h2>
              <p className="text-muted-foreground">{t('modal.success_edit')}</p>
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
                    <h2 className="text-xl font-bold text-foreground">تعديل بيانات الخادم</h2>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-0.5">ID: #{servant.id.toUpperCase()}</p>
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
                      <label className="text-xs font-bold text-muted-foreground uppercase">الاسم (عربي)</label>
                      <input type="text" value={formData.nameAr} onChange={(e) => setFormData({...formData, nameAr: e.target.value})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">الاسم (إنجليزي)</label>
                      <input type="text" value={formData.nameEn} onChange={(e) => setFormData({...formData, nameEn: e.target.value})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">الجنس</label>
                      <select value={formData.gender} onChange={(e) => setFormData({...formData, gender: e.target.value as any})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 font-bold">
                        <option value="male">ذكر</option>
                        <option value="female">أنثى</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">الحالة الاجتماعية</label>
                      <select value={formData.maritalStatus} onChange={(e) => setFormData({...formData, maritalStatus: e.target.value as any})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 font-bold">
                        <option value="single">أعزب/آنسة</option>
                        <option value="married">متزوج/ة</option>
                        <option value="widowed">أرمل/ة</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">تاريخ الميلاد</label>
                      <input type="date" value={formData.birthDate} onChange={(e) => setFormData({...formData, birthDate: e.target.value})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">Avatar Initials</label>
                      <input type="text" value={formData.avatarInitials} onChange={(e) => setFormData({...formData, avatarInitials: e.target.value})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">Avatar Color</label>
                      <input type="color" value={formData.avatarColor} onChange={(e) => setFormData({...formData, avatarColor: e.target.value})} className="w-full h-11 rounded-xl border bg-secondary/30 font-bold cursor-pointer" />
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">رقم الموبايل</label>
                      <input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">رقم موبايل آخر</label>
                      <input type="tel" value={formData.altPhone} onChange={(e) => setFormData({...formData, altPhone: e.target.value})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2 col-span-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">البريد الإلكتروني</label>
                      <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">المنطقة</label>
                      <input type="text" value={formData.neighborhoodAr} onChange={(e) => setFormData({...formData, neighborhoodAr: e.target.value})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">العنوان</label>
                      <input type="text" value={formData.addressAr} onChange={(e) => setFormData({...formData, addressAr: e.target.value})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2 col-span-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">الوظيفة</label>
                      <input type="text" value={formData.jobAr} onChange={(e) => setFormData({...formData, jobAr: e.target.value})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 font-bold" />
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2 col-span-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">الكنيسة</label>
                      <input type="text" value={formData.churchNameAr} onChange={(e) => setFormData({...formData, churchNameAr: e.target.value})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">طريقة المواصلات</label>
                      <input type="text" value={formData.transportationMethodAr} onChange={(e) => setFormData({...formData, transportationMethodAr: e.target.value})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">الهوايات</label>
                      <input type="text" value={formData.hobbiesAr} onChange={(e) => setFormData({...formData, hobbiesAr: e.target.value})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">المرحلة التعليمية</label>
                      <input type="text" value={formData.educationAr} onChange={(e) => setFormData({...formData, educationAr: e.target.value})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">اسم المدرسة/الكلية</label>
                      <input type="text" value={formData.schoolNameAr} onChange={(e) => setFormData({...formData, schoolNameAr: e.target.value})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">الشهادة</label>
                      <input type="text" value={formData.degreeAr} onChange={(e) => setFormData({...formData, degreeAr: e.target.value})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">التخصص (للجامعة)</label>
                      <input type="text" value={formData.universityMajorAr} onChange={(e) => setFormData({...formData, universityMajorAr: e.target.value})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 font-bold" />
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="grid gap-6 sm:grid-cols-2">
                    <div className="flex items-center gap-4 h-11">
                      <label className="text-xs font-bold text-muted-foreground uppercase">بيخدم حالياً؟</label>
                      <input type="checkbox" checked={formData.servesInMinistry} onChange={(e) => setFormData({...formData, servesInMinistry: e.target.checked})} className="w-5 h-5 accent-primary" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">الخدمة الحالية</label>
                      <input type="text" value={formData.ministryNameAr} onChange={(e) => setFormData({...formData, ministryNameAr: e.target.value})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 font-bold disabled:opacity-50" disabled={!formData.servesInMinistry} />
                    </div>
                    <div className="space-y-2 col-span-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">بيتخدم في خدمة إيه؟</label>
                      <input type="text" value={formData.servedInServiceAr} onChange={(e) => setFormData({...formData, servedInServiceAr: e.target.value})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">عدد أفراد الأسرة</label>
                      <input type="number" value={formData.familyCount} onChange={(e) => setFormData({...formData, familyCount: parseInt(e.target.value)})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">علاقة الأب بالأم</label>
                      <input type="text" value={formData.parentalRelationshipAr} onChange={(e) => setFormData({...formData, parentalRelationshipAr: e.target.value})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="flex items-center gap-4 h-11">
                      <label className="text-xs font-bold text-muted-foreground uppercase">بيجي الكنيسة مع الأسرة؟</label>
                      <input type="checkbox" checked={formData.comesWithFamily} onChange={(e) => setFormData({...formData, comesWithFamily: e.target.checked})} className="w-5 h-5 accent-primary" />
                    </div>
                    <div className="flex items-center gap-4 h-11">
                      <label className="text-xs font-bold text-muted-foreground uppercase">علاج منتظم؟</label>
                      <input type="checkbox" checked={formData.takesRegularMedication} onChange={(e) => setFormData({...formData, takesRegularMedication: e.target.checked})} className="w-5 h-5 accent-primary" />
                    </div>
                    <div className="space-y-2 col-span-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">تفاصيل العلاج</label>
                      <input type="text" value={formData.medicationDetailsAr} onChange={(e) => setFormData({...formData, medicationDetailsAr: e.target.value})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 font-bold disabled:opacity-50" disabled={!formData.takesRegularMedication} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">تاريخ الانضمام</label>
                      <input type="date" value={formData.joinDate} onChange={(e) => setFormData({...formData, joinDate: e.target.value})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 font-bold" />
                    </div>
                  </motion.div>
                )}

                {step === 5 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">أب الاعتراف</label>
                      <input type="text" value={formData.confessionFatherNameAr} onChange={(e) => setFormData({...formData, confessionFatherNameAr: e.target.value})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">آخر اعتراف</label>
                      <input type="date" value={formData.lastConfessionDate} onChange={(e) => setFormData({...formData, lastConfessionDate: e.target.value})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">آخر افتقاد له</label>
                      <input type="date" value={formData.lastFollowupDate} onChange={(e) => setFormData({...formData, lastFollowupDate: e.target.value})} className="w-full h-11 px-4 rounded-xl border bg-secondary/30 font-bold" />
                    </div>
                    <div className="flex items-center gap-4 h-11">
                      <label className="text-xs font-bold text-muted-foreground uppercase">يحضر قداس الجمعة؟</label>
                      <input type="checkbox" checked={formData.attendsFridayMass} onChange={(e) => setFormData({...formData, attendsFridayMass: e.target.checked})} className="w-5 h-5 accent-primary" />
                    </div>
                    <div className="space-y-2 col-span-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase">ملاحظات إضافية</label>
                      <textarea value={formData.notesAr} onChange={(e) => setFormData({...formData, notesAr: e.target.value})} className="w-full h-24 p-4 rounded-xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 resize-none font-medium" />
                    </div>
                    
                    <div className="col-span-2 pt-4 border-t">
                      <h4 className="text-xs font-black text-primary uppercase mb-4 tracking-widest">إحصائيات الخدمة (للمتابعة)</h4>
                      <div className="grid grid-cols-4 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-muted-foreground uppercase">الموكلين</label>
                          <input type="number" value={formData.assignedCount} onChange={(e) => setFormData({...formData, assignedCount: parseInt(e.target.value)})} className="w-full h-9 px-3 rounded-lg border bg-secondary/20 font-bold" />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-muted-foreground uppercase">تمت زيارتهم</label>
                          <input type="number" value={formData.visitedCount} onChange={(e) => setFormData({...formData, visitedCount: parseInt(e.target.value)})} className="w-full h-9 px-3 rounded-lg border bg-secondary/20 font-bold" />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-muted-foreground uppercase">قيد الانتظار</label>
                          <input type="number" value={formData.pendingCount} onChange={(e) => setFormData({...formData, pendingCount: parseInt(e.target.value)})} className="w-full h-9 px-3 rounded-lg border bg-secondary/20 font-bold" />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-muted-foreground uppercase">متأخرين</label>
                          <input type="number" value={formData.overdueCount} onChange={(e) => setFormData({...formData, overdueCount: parseInt(e.target.value)})} className="w-full h-9 px-3 rounded-lg border bg-secondary/20 font-bold" />
                        </div>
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
