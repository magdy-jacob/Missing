'use client';

import React from 'react';
import { ServantLayout } from '@/components/layout/ServantLayout';
import { useLanguage } from '@/hooks/useLanguage';
import { Settings } from 'lucide-react';
import { ProfileSettings } from '@/components/shared/ProfileSettings';

export default function ServantSettingsPage() {
  const { t } = useLanguage();

  const servantData = {
    nameAr: 'بيتر عزيز',
    nameEn: 'Peter Aziz',
    email: 'peter.aziz@example.com',
    phone: '01003000004',
    addressAr: '22 مصر الجديدة، القاهرة',
    addressEn: '22 Heliopolis, Cairo',
    neighborhoodAr: 'مصر الجديدة',
    neighborhoodEn: 'Heliopolis',
    roleAr: 'خادم',
    roleEn: 'Servant',
    avatarInitials: 'PA',
    avatarColor: '#2D7A4F'
  };

  return (
    <ServantLayout>
      <div className="space-y-10">
        <div className="space-y-2">
          <h1 className="text-4xl font-black text-foreground tracking-tight flex items-center gap-4">
            <Settings size={40} className="text-muted-foreground" />
            {t('nav.settings')}
          </h1>
          <p className="text-muted-foreground text-lg">{t('settings.profile_subtitle')}</p>
        </div>

        <ProfileSettings initialData={servantData} />
      </div>
    </ServantLayout>
  );
}
