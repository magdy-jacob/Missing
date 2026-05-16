'use client';

import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { PriestStatsOverview } from '@/components/priest/PriestStatsOverview';
import { PriestChurchStats } from '@/components/priest/PriestChurchStats';
import { PriestServantList } from '@/components/priest/PriestServantList';
import { PriestActivityFeed } from '@/components/priest/PriestActivityFeed';
import { motion } from 'framer-motion';

export default function PriestDashboardPage() {
  const { t, language } = useLanguage();

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-1"
      >
        <h1 className="text-3xl font-bold tracking-tight">
          {t('dashboard.welcome')}, {language === 'ar' ? 'الأب مكسيموس' : 'Fr. Maximus'} 👋
        </h1>
        <p className="text-muted-foreground">
          {t('priest.dashboard.title')} - {new Date().toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </motion.div>

      {/* Main Stats (6 cards) */}
      <PriestStatsOverview />

      <div className="space-y-8">
        {/* Church-wide Stats (4 boxes) */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold">{t('dashboard.overview')}</h2>
          <PriestChurchStats />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Servants Progress Section (2/3 width) */}
          <div className="lg:col-span-2 space-y-4">
            <PriestServantList />
          </div>

          {/* Recent Activity Feed (1/3 width) */}
          <div className="space-y-4">
            <PriestActivityFeed />
          </div>
        </div>
      </div>
    </div>
  );
}
