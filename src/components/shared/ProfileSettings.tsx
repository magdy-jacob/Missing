'use client';

import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Camera, 
  Lock, 
  Languages, 
  Moon, 
  Sun,
  Save,
  CheckCircle2,
  ShieldCheck,
  Globe
} from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { LanguageToggle } from '@/components/shared/LanguageToggle';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { showAlert } from '@/lib/alerts';
import Swal from 'sweetalert2';

interface ProfileSettingsProps {
  initialData: {
    nameAr: string;
    nameEn: string;
    email: string;
    phone: string;
    addressAr: string;
    addressEn: string;
    neighborhoodAr: string;
    neighborhoodEn: string;
    roleAr: string;
    roleEn: string;
    avatarInitials: string;
    avatarColor: string;
  };
  onSave?: (data: any) => void;
}

export function ProfileSettings({ initialData, onSave }: ProfileSettingsProps) {
  const { t, language, isRTL } = useLanguage();
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const [formData, setFormData] = useState({
    nameAr: initialData.nameAr,
    nameEn: initialData.nameEn,
    email: initialData.email,
    phone: initialData.phone,
    addressAr: initialData.addressAr,
    addressEn: initialData.addressEn,
    neighborhoodAr: initialData.neighborhoodAr,
    neighborhoodEn: initialData.neighborhoodEn,
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleSave = async () => {
    const result = await Swal.fire({
      title: language === 'ar' ? 'هل أنت متأكد؟' : 'Are you sure?',
      text: language === 'ar' ? 'هل تريد حفظ التعديلات في الملف الشخصي؟' : 'Do you want to save the profile changes?',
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
      setIsSaving(true);
      // Simulate API call
      setTimeout(() => {
        setIsSaving(false);
        setSaveSuccess(true);
        showAlert(
          language === 'ar' ? 'تم الحفظ!' : 'Saved!',
          language === 'ar' ? 'تم تحديث الإعدادات بنجاح.' : 'Settings updated successfully.',
          'success',
          language
        );
        if (onSave) onSave(formData);
        setTimeout(() => setSaveSuccess(false), 3000);
      }, 1000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-20 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column: Avatar & Quick Settings */}
        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card dark:bg-card-dark border border-border/50 rounded-[2.5rem] p-8 shadow-sm flex flex-col items-center text-center space-y-6"
          >
            <div className="relative group">
              <div 
                className="w-32 h-32 rounded-full flex items-center justify-center text-white text-4xl font-bold shadow-xl border-4 border-background overflow-hidden transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundColor: initialData.avatarColor }}
              >
                {initialData.avatarInitials}
              </div>
              <button className="absolute bottom-0 right-0 p-3 bg-primary text-white rounded-2xl shadow-lg hover:scale-110 transition-transform active:scale-95">
                <Camera size={20} />
              </button>
            </div>
            <div>
              <h3 className="text-xl font-bold">{language === 'ar' ? formData.nameAr : formData.nameEn}</h3>
              <p className="text-primary font-bold text-xs uppercase tracking-widest mt-1">
                {language === 'ar' ? initialData.roleAr : initialData.roleEn}
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-card dark:bg-card-dark border border-border/50 rounded-[2.5rem] p-8 shadow-sm space-y-6"
          >
            <h4 className="text-sm font-black text-muted-foreground uppercase tracking-widest flex items-center gap-2">
              <Languages size={18} />
              {t('settings.app_preferences')}
            </h4>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-secondary/30 rounded-2xl border border-border/30">
                <span className="font-bold text-sm">{t('settings.language')}</span>
                <LanguageToggle />
              </div>

              <div className="flex items-center justify-between p-4 bg-secondary/30 rounded-2xl border border-border/30">
                <span className="font-bold text-sm">{t('settings.theme')}</span>
                <ThemeToggle />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Main Form */}
        <div className="md:col-span-2 space-y-8">
          {/* Personal Info Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card dark:bg-card-dark border border-border/50 rounded-[2.5rem] p-8 shadow-sm space-y-8"
          >
            <h3 className="text-2xl font-bold flex items-center gap-2">
              <ShieldCheck size={24} className="text-primary" />
              {t('profile.personal_info')}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-muted-foreground flex items-center gap-2 px-1">
                  <User size={14} />
                  {t('forms.full_name')}
                </label>
                <input 
                  type="text" 
                  className="w-full px-5 py-3 bg-secondary/30 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all outline-none font-medium text-sm"
                  value={formData.nameAr}
                  onChange={(e) => setFormData({...formData, nameAr: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-muted-foreground flex items-center gap-2 px-1">
                  <Globe size={14} />
                  {t('forms.full_name_en')}
                </label>
                <input 
                  type="text" 
                  className="w-full px-5 py-3 bg-secondary/30 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all outline-none font-medium text-sm"
                  value={formData.nameEn}
                  onChange={(e) => setFormData({...formData, nameEn: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-muted-foreground flex items-center gap-2 px-1">
                  <Mail size={14} />
                  {t('settings.admin_email')}
                </label>
                <input 
                  type="email" 
                  className="w-full px-5 py-3 bg-secondary/30 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all outline-none font-medium text-sm"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-muted-foreground flex items-center gap-2 px-1">
                  <Phone size={14} />
                  {t('settings.admin_phone')}
                </label>
                <input 
                  type="text" 
                  className="w-full px-5 py-3 bg-secondary/30 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all outline-none font-medium text-sm"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <label className="text-sm font-bold text-muted-foreground flex items-center gap-2 px-1">
                  <MapPin size={14} />
                  {t('settings.admin_address')} (عربي)
                </label>
                <input 
                  type="text" 
                  className="w-full px-5 py-3 bg-secondary/30 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all outline-none font-medium text-sm"
                  value={formData.addressAr}
                  onChange={(e) => setFormData({...formData, addressAr: e.target.value})}
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <label className="text-sm font-bold text-muted-foreground flex items-center gap-2 px-1">
                  <MapPin size={14} />
                  {t('settings.admin_address')} (EN)
                </label>
                <input 
                  type="text" 
                  className="w-full px-5 py-3 bg-secondary/30 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all outline-none font-medium text-sm"
                  value={formData.addressEn}
                  onChange={(e) => setFormData({...formData, addressEn: e.target.value})}
                />
              </div>
            </div>
          </motion.div>

          {/* Security Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-card dark:bg-card-dark border border-border/50 rounded-[2.5rem] p-8 shadow-sm space-y-8"
          >
            <h3 className="text-2xl font-bold flex items-center gap-2">
              <Lock size={24} className="text-danger" />
              {t('settings.security_title')}
            </h3>

            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-muted-foreground px-1">{t('settings.current_password')}</label>
                  <input 
                    type="password" 
                    className="w-full px-5 py-3 bg-secondary/30 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all outline-none text-sm"
                    placeholder="••••••••"
                    value={formData.currentPassword}
                    onChange={(e) => setFormData({...formData, currentPassword: e.target.value})}
                  />
                </div>
                <div />
                <div className="space-y-2">
                  <label className="text-sm font-bold text-muted-foreground px-1">{t('settings.new_password')}</label>
                  <input 
                    type="password" 
                    className="w-full px-5 py-3 bg-secondary/30 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all outline-none text-sm"
                    placeholder="••••••••"
                    value={formData.newPassword}
                    onChange={(e) => setFormData({...formData, newPassword: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-muted-foreground px-1">{t('settings.confirm_password')}</label>
                  <input 
                    type="password" 
                    className="w-full px-5 py-3 bg-secondary/30 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all outline-none text-sm"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Save Button */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-end gap-4"
          >
            <button 
              onClick={handleSave}
              disabled={isSaving}
              className={cn(
                "flex items-center gap-3 px-10 py-4 rounded-2xl font-black text-lg shadow-xl transition-all active:scale-95",
                saveSuccess ? "bg-success text-white" : "bg-primary text-primary-foreground hover:shadow-primary/30"
              )}
            >
              {isSaving ? (
                <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
              ) : saveSuccess ? (
                <>
                  <CheckCircle2 size={24} />
                  {language === 'ar' ? 'تم الحفظ!' : 'Done!'}
                </>
              ) : (
                <>
                  <Save size={24} />
                  {t('settings.save_changes')}
                </>
              )}
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
