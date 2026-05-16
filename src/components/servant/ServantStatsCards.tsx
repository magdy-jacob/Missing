'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Users, CheckCircle2, XCircle, PieChart } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { getServantStats, CURRENT_SERVANT_ID } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

export function ServantStatsCards() {
  const { t } = useLanguage();
  const statsData = getServantStats(CURRENT_SERVANT_ID);

  if (!statsData) return null;

  const stats = [
    {
      id: 'total-assigned',
      label: t('servant.dashboard.total_assigned'),
      value: statsData.assignedCount,
      icon: Users,
      color: 'text-[var(--gold)]',
      bg: 'bg-[var(--gold)]/10',
      border: 'border-[var(--gold)]/20',
      progress: 100
    },
    {
      id: 'completed',
      label: t('servant.dashboard.completed'),
      value: statsData.completedCount,
      icon: CheckCircle2,
      color: 'text-[var(--success)]',
      bg: 'bg-[var(--success)]/10',
      border: 'border-[var(--success)]/20',
      progress: statsData.completionRate
    },
    {
      id: 'remaining',
      label: t('servant.dashboard.remaining'),
      value: statsData.remainingCount,
      icon: XCircle,
      color: 'text-[var(--danger)]',
      bg: 'bg-[var(--danger)]/10',
      border: 'border-[var(--danger)]/20',
      progress: 100 - statsData.completionRate
    },
    {
      id: 'completion-rate',
      label: t('servant.dashboard.completion_rate'),
      value: `${statsData.completionRate}%`,
      icon: PieChart,
      color: 'text-[var(--purple)]',
      bg: 'bg-[var(--purple)]/10',
      border: 'border-[var(--purple)]/20',
      progress: statsData.completionRate
    }
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
          className={cn(
            "group relative overflow-hidden rounded-[2rem] border p-8 transition-all hover:shadow-xl",
            "bg-card hover:border-primary/30",
            stat.border
          )}
        >
          {/* Decorative background element */}
          <div className={cn("absolute -right-4 -top-4 h-24 w-24 rounded-full opacity-10 transition-transform group-hover:scale-125", stat.bg)} />

          <div className="flex items-center justify-between">
            <div className={cn("rounded-2xl p-3 shadow-lg", stat.bg, stat.color)}>
              <stat.icon size={28} />
            </div>
          </div>

          <div className="mt-6 space-y-1">
            <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider">{stat.label}</p>
            <h3 className="text-4xl font-black tracking-tight text-foreground">{stat.value}</h3>
          </div>

          {/* Progress bar */}
          <div className="mt-6 h-2 w-full rounded-full bg-muted overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${stat.progress}%` }}
              transition={{ delay: 0.5 + index * 0.1, duration: 1 }}
              className={cn("h-full rounded-full", stat.bg.replace('/10', ''))} 
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
