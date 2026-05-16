'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatsCards } from '@/components/dashboard/StatsCards';
import { ServantProgress } from '@/components/dashboard/ServantProgress';
import { AlertsPanel } from '@/components/dashboard/AlertsPanel';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { ActivityFeed } from '@/components/dashboard/ActivityFeed';
import { useLanguage } from '@/hooks/useLanguage';
import { motion } from 'framer-motion';

export default function DashboardPage() {
  const { t } = useLanguage();

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="flex flex-col gap-1">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl font-bold tracking-tight text-foreground"
          >
            {t('dashboard.welcome')}, مجدي يعقوب 👋
          </motion.h2>
          <p className="text-muted-foreground">
            {t('dashboard.overview')}
          </p>
        </div>

        {/* Stats Grid */}
        <StatsCards />

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Column (2/3) */}
          <div className="lg:col-span-2 space-y-8">
             {/* Quick Actions */}
             <div className="space-y-4">
                <h3 className="text-lg font-bold text-foreground">{t('quick_actions.title')}</h3>
                <QuickActions />
             </div>

             {/* Servant Performance */}
             <ServantProgress />

             {/* Activity Feed Placeholder for Desktop Grid logic */}
             <div className="lg:hidden">
                <AlertsPanel />
             </div>
          </div>

          {/* Sidebar Column (1/3) */}
          <div className="space-y-8">
             {/* Alerts (Only on Desktop) */}
             <div className="hidden lg:block">
                <AlertsPanel />
             </div>

             {/* Recent Activity */}
             <ActivityFeed />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
