'use client';

import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { Settings } from 'lucide-react';
import { ProfileSettings } from '@/components/shared/ProfileSettings';
import { mockPriest } from '@/lib/mock-data';

export default function PriestSettingsPage() {
  const { t } = useLanguage();

  const priestData = {
    nameAr: mockPriest.nameAr,
    nameEn: mockPriest.nameEn,
    email: mockPriest.email,
    phone: mockPriest.phone,
    addressAr: '12 شارع الكنيسة، المعادي', // Default mock if not in object
    addressEn: '12 Church St, Maadi',
    neighborhoodAr: 'المعادي',
    neighborhoodEn: 'Maadi',
    roleAr: 'أب كاهن',
    roleEn: 'Priest',
    avatarInitials: mockPriest.avatarInitials,
    avatarColor: mockPriest.avatarColor
  };

  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <h1 className="text-4xl font-black text-foreground tracking-tight flex items-center gap-4">
          <Settings size={40} className="text-muted-foreground" />
          {t('nav.settings')}
        </h1>
        <p className="text-muted-foreground text-lg">{t('settings.profile_subtitle')}</p>
      </div>

      <ProfileSettings initialData={priestData} />
    </div>
  );
}
