'use client';

import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { PriestPersonList } from '@/components/priest/PriestPersonList';

export default function PriestPeoplePage() {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{t('people.title')}</h1>
        <p className="text-muted-foreground">{t('people.subtitle')}</p>
      </div>

      <PriestPersonList />
    </div>
  );
}
