'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/hooks/useLanguage';
import { X, ChevronRight, ChevronLeft, Save, User, ShieldCheck, FileText, CheckCircle2, MapPin, Briefcase, GraduationCap, Heart, Calendar, Mail, Cross, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Person } from '@/types';
import { mockServants } from '@/lib/mock-data';
import { showAlert } from '@/lib/alerts';
import Swal from 'sweetalert2';

interface EditPersonModalProps {
  isOpen: boolean;
  onClose: () => void;
  person: Person;
}

export function EditPersonModal({ isOpen, onClose, person }: EditPersonModalProps) {
  const { t, language, isRTL } = useLanguage();
  const [step, setStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    nameAr: person.nameAr,
    nameEn: person.nameEn,
    gender: person.gender,
    birthDate: person.birthDate || '',
    phone: person.phone,
    altPhone: person.altPhone || '',
    email: person.email || '',
    maritalStatus: person.maritalStatus,
    neighborhoodAr: person.neighborhoodAr || '',
    neighborhoodEn: person.neighborhood || '',
    addressAr: person.addressAr || '',
    addressEn: person.address || '',
    jobAr: person.jobAr || '',
    jobEn: person.job || '',
    educationAr: person.educationAr || '',
    educationEn: person.education || '',
    schoolNameAr: person.schoolNameAr || '',
    universityMajorAr: person.universityMajorAr || '',
    churchNameAr: person.churchNameAr || '',
    transportationMethodAr: person.transportationMethodAr || '',
    hobbiesAr: person.hobbiesAr || '',
    servantId: person.servantId,
    confessionFather: person.confessionFatherNameAr || '',
    lastConfessionDate: person.lastConfessionDate || '',
    lastChurchVisitDate: person.lastChurchVisitDate || '',
    lastHomeVisitDate: person.lastHomeVisitDate || '',
    lastFollowupDate: person.lastFollowupDate || '',
    attendsFridayMass: person.attendsFridayMass,
    ministryAr: person.ministryNameAr || '',
    familyCount: person.familyCount || 0,
    parentalRelationshipAr: person.parentalRelationshipAr || '',
    comesWithFamily: person.comesWithFamily || false,
    takesRegularMedication: person.takesRegularMedication || false,
    medicationDetailsAr: person.medicationDetailsAr || '',
    notesAr: person.notesAr || '',
    notesEn: person.notes || '',
  });

  useEffect(() => {
    if (isOpen) {
      setFormData({
        nameAr: person.nameAr,
        nameEn: person.nameEn,
        gender: person.gender,
        birthDate: person.birthDate || '',
        phone: person.phone,
        altPhone: person.altPhone || '',
        email: person.email || '',
        maritalStatus: person.maritalStatus,
        neighborhoodAr: person.neighborhoodAr || '',
        neighborhoodEn: person.neighborhood || '',
        addressAr: person.addressAr || '',
        addressEn: person.address || '',
        jobAr: person.jobAr || '',
        jobEn: person.job || '',
        educationAr: person.educationAr || '',
        educationEn: person.education || '',
        schoolNameAr: person.schoolNameAr || '',
        universityMajorAr: person.universityMajorAr || '',
        churchNameAr: person.churchNameAr || '',
        transportationMethodAr: person.transportationMethodAr || '',
        hobbiesAr: person.hobbiesAr || '',
        servantId: person.servantId,
        confessionFather: person.confessionFatherNameAr || '',
        lastConfessionDate: person.lastConfessionDate || '',
        lastChurchVisitDate: person.lastChurchVisitDate || '',
        lastHomeVisitDate: person.lastHomeVisitDate || '',
        lastFollowupDate: person.lastFollowupDate || '',
        attendsFridayMass: person.attendsFridayMass,
        ministryAr: person.ministryNameAr || '',
        familyCount: person.familyCount || 0,
        parentalRelationshipAr: person.parentalRelationshipAr || '',
        comesWithFamily: person.comesWithFamily || false,
        takesRegularMedication: person.takesRegularMedication || false,
        medicationDetailsAr: person.medicationDetailsAr || '',
        notesAr: person.notesAr || '',
        notesEn: person.notes || '',
      });
      setStep(1);
      setIsSuccess(false);
    }
  }, [isOpen, person]);

  const steps = [
    { id: 1, title: t('modal.step1'), icon: User },
    { id: 2, title: t('modal.step2'), icon: GraduationCap },
    { id: 3, title: t('profile.church'), icon: Cross },
    { id: 4, title: t('profile.family'), icon: Users },
    { id: 5, title: t('profile.notes'), icon: FileText },
  ];

  const handleSave = async () => {
    const result = await Swal.fire({
      title: language === 'ar' ? 'هل أنت متأكد؟' : 'Are you sure?',
      text: language === 'ar' ? 'هل تريد حفظ التعديلات؟' : 'Do you want to save the changes?',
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
        language === 'ar' ? 'تم تحديث البيانات بنجاح.' : 'Data updated successfully.',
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
          className="relative w-full max-w-3xl bg-card rounded-[2.5rem] shadow-2xl overflow-hidden border border-border/50 flex flex-col max-h-[90vh]"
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
                    <h2 className="text-xl font-bold text-foreground">{t('profile.edit')} {language === 'ar' ? person.nameAr : person.nameEn}</h2>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-0.5">ID: #{person.id.toUpperCase()}</p>
                  </div>
                </div>
                <button onClick={onClose} className="p-2 rounded-full hover:bg-secondary text-muted-foreground transition-colors">
                  <X size={20} />
                </button>
              </div>

              {/* Stepper */}
              <div className="px-6 py-6 flex items-center justify-between border-b bg-secondary/10 overflow-x-auto">
                {steps.map((s, index) => (
                  <React.Fragment key={s.id}>
                    <div className="flex flex-col items-center gap-2 min-w-[60px]">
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
                    </div>
                    {index < steps.length - 1 && (
                      <div className={cn("flex-1 h-[2px] mx-2 transition-all duration-700 rounded-full", step > s.id ? "bg-success-500" : "bg-muted")} />
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Form Area */}
              <div className="p-10 overflow-y-auto flex-1">
                {step === 1 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                        {t('profile.name')} (AR)
                      </label>
                      <input 
                        type="text" 
                        value={formData.nameAr}
                        onChange={(e) => setFormData({...formData, nameAr: e.target.value})}
                        className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                        {t('profile.name')} (EN)
                      </label>
                      <input 
                        type="text" 
                        value={formData.nameEn}
                        onChange={(e) => setFormData({...formData, nameEn: e.target.value})}
                        className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{t('profile.gender')}</label>
                      <select 
                        value={formData.gender}
                        onChange={(e) => setFormData({...formData, gender: e.target.value as any})}
                        className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold"
                      >
                        <option value="male">{t('gender.male')}</option>
                        <option value="female">{t('gender.female')}</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{t('profile.birth_date')}</label>
                      <input 
                        type="date" 
                        value={formData.birthDate}
                        onChange={(e) => setFormData({...formData, birthDate: e.target.value})}
                        className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{t('profile.phone')}</label>
                      <input 
                        type="text" 
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{t('profile.alt_phone')}</label>
                      <input 
                        type="text" 
                        value={formData.altPhone}
                        onChange={(e) => setFormData({...formData, altPhone: e.target.value})}
                        className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{t('profile.marital_status')}</label>
                      <select 
                        value={formData.maritalStatus}
                        onChange={(e) => setFormData({...formData, maritalStatus: e.target.value as any})}
                        className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold"
                      >
                        <option value="single">{t('marital.single')}</option>
                        <option value="married">{t('marital.married')}</option>
                        <option value="widowed">{t('marital.widowed')}</option>
                        <option value="divorced">{t('marital.divorced')}</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{t('profile.email')}</label>
                      <input 
                        type="email" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold" 
                      />
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{t('profile.neighborhood')} (AR)</label>
                      <input 
                        type="text" 
                        value={formData.neighborhoodAr}
                        onChange={(e) => setFormData({...formData, neighborhoodAr: e.target.value})}
                        className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{t('profile.address')} (AR)</label>
                      <input 
                        type="text" 
                        value={formData.addressAr}
                        onChange={(e) => setFormData({...formData, addressAr: e.target.value})}
                        className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{t('profile.job')} (AR)</label>
                      <input 
                        type="text" 
                        value={formData.jobAr}
                        onChange={(e) => setFormData({...formData, jobAr: e.target.value})}
                        className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{t('profile.education')} (AR)</label>
                      <input 
                        type="text" 
                        value={formData.educationAr}
                        onChange={(e) => setFormData({...formData, educationAr: e.target.value})}
                        className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">المدرسة / الكلية</label>
                      <input 
                        type="text" 
                        value={formData.schoolNameAr}
                        onChange={(e) => setFormData({...formData, schoolNameAr: e.target.value})}
                        className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">التخصص / الفرقة</label>
                      <input 
                        type="text" 
                        value={formData.universityMajorAr}
                        onChange={(e) => setFormData({...formData, universityMajorAr: e.target.value})}
                        className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold" 
                      />
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">اسم الكنيسة</label>
                      <input 
                        type="text" 
                        value={formData.churchNameAr}
                        onChange={(e) => setFormData({...formData, churchNameAr: e.target.value})}
                        className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">الخادم المسؤول</label>
                      <select 
                        value={formData.servantId}
                        onChange={(e) => setFormData({...formData, servantId: e.target.value})}
                        className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold"
                      >
                        {mockServants.map(s => (
                          <option key={s.id} value={s.id}>{language === 'ar' ? s.nameAr : s.nameEn}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">أب الاعتراف</label>
                      <input 
                        type="text" 
                        value={formData.confessionFather}
                        onChange={(e) => setFormData({...formData, confessionFather: e.target.value})}
                        className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">الخدمة المشترك بها</label>
                      <input 
                        type="text" 
                        value={formData.ministryAr}
                        onChange={(e) => setFormData({...formData, ministryAr: e.target.value})}
                        className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">تاريخ آخر اعتراف</label>
                      <input 
                        type="date" 
                        value={formData.lastConfessionDate}
                        onChange={(e) => setFormData({...formData, lastConfessionDate: e.target.value})}
                        className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">تاريخ آخر زيارة للكنيسة</label>
                      <input 
                        type="date" 
                        value={formData.lastChurchVisitDate}
                        onChange={(e) => setFormData({...formData, lastChurchVisitDate: e.target.value})}
                        className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold" 
                      />
                    </div>
                    <div className="flex items-center gap-3 pt-4">
                      <input 
                        type="checkbox" 
                        checked={formData.attendsFridayMass}
                        onChange={(e) => setFormData({...formData, attendsFridayMass: e.target.checked})}
                        className="w-5 h-5 rounded border-primary text-primary focus:ring-primary"
                      />
                      <label className="text-sm font-bold text-foreground">يحضر قداس الجمعة</label>
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">عدد أفراد الأسرة</label>
                      <input 
                        type="number" 
                        value={formData.familyCount}
                        onChange={(e) => setFormData({...formData, familyCount: parseInt(e.target.value)})}
                        className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">علاقة الأب والأم</label>
                      <input 
                        type="text" 
                        value={formData.parentalRelationshipAr}
                        onChange={(e) => setFormData({...formData, parentalRelationshipAr: e.target.value})}
                        className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">طريقة المواصلات</label>
                      <input 
                        type="text" 
                        value={formData.transportationMethodAr}
                        onChange={(e) => setFormData({...formData, transportationMethodAr: e.target.value})}
                        className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">الهوايات</label>
                      <input 
                        type="text" 
                        value={formData.hobbiesAr}
                        onChange={(e) => setFormData({...formData, hobbiesAr: e.target.value})}
                        className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold" 
                      />
                    </div>
                    <div className="flex items-center gap-3 pt-4">
                      <input 
                        type="checkbox" 
                        checked={formData.comesWithFamily}
                        onChange={(e) => setFormData({...formData, comesWithFamily: e.target.checked})}
                        className="w-5 h-5 rounded border-primary text-primary focus:ring-primary"
                      />
                      <label className="text-sm font-bold text-foreground">يأتي مع الأسرة</label>
                    </div>
                    <div className="flex items-center gap-3 pt-4">
                      <input 
                        type="checkbox" 
                        checked={formData.takesRegularMedication}
                        onChange={(e) => setFormData({...formData, takesRegularMedication: e.target.checked})}
                        className="w-5 h-5 rounded border-primary text-primary focus:ring-primary"
                      />
                      <label className="text-sm font-bold text-foreground">يأخذ علاج منتظم</label>
                    </div>
                    {formData.takesRegularMedication && (
                      <div className="space-y-2 col-span-2">
                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">تفاصيل العلاج</label>
                        <input 
                          type="text" 
                          value={formData.medicationDetailsAr}
                          onChange={(e) => setFormData({...formData, medicationDetailsAr: e.target.value})}
                          className="w-full h-12 px-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold" 
                        />
                      </div>
                    )}
                  </motion.div>
                )}

                {step === 5 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                        {t('profile.notes')} (AR)
                      </label>
                      <textarea 
                        value={formData.notesAr}
                        onChange={(e) => setFormData({...formData, notesAr: e.target.value})}
                        className="w-full h-40 p-5 rounded-2xl border bg-secondary/30 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none font-medium"
                      />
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
