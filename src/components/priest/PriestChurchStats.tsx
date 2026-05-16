'use client';

import React from 'react';
import { 
  BarChart3, 
  AlertCircle, 
  CheckCircle2, 
  UserX 
} from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { mockChurchStats } from '@/lib/mock-data';
import { motion } from 'framer-motion';

export function PriestChurchStats() {
  const { t } = useLanguage();

  const stats = [
    {
      label: t('priest.stats.total_followup'),
      value: mockChurchStats.totalFollowupsMonth,
      icon: BarChart3,
      color: 'text-primary',
      bg: 'bg-primary/10',
    },
    {
      label: t('priest.stats.urgent'),
      value: mockChurchStats.urgentNotesCount,
      icon: AlertCircle,
      color: 'text-danger',
      bg: 'bg-danger/10',
    },
    {
      label: t('priest.stats.normal'),
      value: mockChurchStats.normalNotesCount,
      icon: CheckCircle2,
      color: 'text-warning',
      bg: 'bg-warning/10',
    },
    {
      label: t('priest.stats.uncontacted'),
      value: mockChurchStats.uncontacted30DaysCount,
      icon: UserX,
      color: 'text-danger',
      bg: 'bg-danger/10',
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1 }}
          className="bg-card dark:bg-card-dark p-5 rounded-2xl border border-border shadow-sm flex items-center gap-4"
        >
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
            <stat.icon size={24} />
          </div>
          <div>
            <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">{stat.label}</p>
            <p className="text-2xl font-bold">{stat.value}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
