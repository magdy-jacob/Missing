'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useLanguage } from '@/hooks/useLanguage';
import { Settings } from 'lucide-react';
import { ProfileSettings } from '@/components/shared/ProfileSettings';

export default function AdminSettingsPage() {
  const { t } = useLanguage();

  const adminData = {
    nameAr: 'الخدمة المركزية',
    nameEn: 'Central Ministry',
    email: 'admin@church.com',
    phone: '01001234567',
    addressAr: '12 شارع الكنيسة، القاهرة',
    addressEn: '12 Church St, Cairo',
    neighborhoodAr: 'القاهرة',
    neighborhoodEn: 'Cairo',
    roleAr: 'مسؤول النظام',
    roleEn: 'System Admin',
    avatarInitials: 'AD',
    avatarColor: '#1e293b'
  };

  return (
    <DashboardLayout>
      <div className="space-y-10">
        <div className="space-y-2">
          <h1 className="text-4xl font-black text-foreground tracking-tight flex items-center gap-4">
            <Settings size={40} className="text-muted-foreground" />
            {t('nav.settings')}
          </h1>
          <p className="text-muted-foreground text-lg">{t('settings.profile_subtitle')}</p>
        </div>

        <ProfileSettings initialData={adminData} />
      </div>
    </DashboardLayout>
  );
}
