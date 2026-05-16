'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Users, UserRound, CheckCircle2, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { mockStats } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

export function StatsCards() {
  const { t } = useLanguage();

  const stats = [
    {
      id: 'total-people',
      label: t('dashboard.stats.total_people'),
      value: mockStats.totalPeople,
      icon: Users,
      trend: '+12%',
      trendUp: true,
      color: 'text-[var(--gold)]',
      bg: 'bg-[var(--gold)]/10',
      border: 'border-[var(--gold)]/20'
    },
    {
      id: 'visited',
      label: t('dashboard.stats.visited_month'),
      value: mockStats.visitedThisMonth,
      icon: CheckCircle2,
      trend: '+5%',
      trendUp: true,
      color: 'text-[var(--success)]',
      bg: 'bg-[var(--success)]/10',
      border: 'border-[var(--success)]/20'
    },
    {
      id: 'overdue',
      label: t('dashboard.stats.overdue'),
      value: mockStats.overdueVisits,
      icon: AlertTriangle,
      trend: '-2%',
      trendUp: false,
      color: 'text-[var(--danger)]',
      bg: 'bg-[var(--danger)]/10',
      border: 'border-[var(--danger)]/20'
    },
    {
      id: 'total-servants',
      label: t('dashboard.stats.total_servants'),
      value: mockStats.totalServants,
      icon: UserRound,
      trend: '0%',
      trendUp: true,
      color: 'text-[var(--purple)]',
      bg: 'bg-[var(--purple)]/10',
      border: 'border-[var(--purple)]/20'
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
            "group relative overflow-hidden rounded-2xl border p-6 transition-all hover:shadow-xl",
            "bg-card hover:border-primary/30",
            stat.border
          )}
        >
          {/* Decorative background element */}
          <div className={cn("absolute -right-4 -top-4 h-24 w-24 rounded-full opacity-10 transition-transform group-hover:scale-125", stat.bg)} />

          <div className="flex items-center justify-between">
            <div className={cn("rounded-xl p-2.5", stat.bg, stat.color)}>
              <stat.icon size={24} />
            </div>
            
            <div className={cn(
               "flex items-center gap-1 text-xs font-bold",
               stat.trendUp ? "text-[var(--success)]" : "text-[var(--danger)]"
            )}>
               {stat.trendUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
               {stat.trend}
            </div>
          </div>

          <div className="mt-4 space-y-1">
            <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
            <h3 className="text-2xl font-bold tracking-tight text-foreground">{stat.value}</h3>
          </div>

          {/* Progress bar hint */}
          <div className="mt-4 h-1.5 w-full rounded-full bg-muted overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${(stat.value / (stat.id === 'total-people' ? 50 : 15)) * 100}%` }}
              className={cn("h-full rounded-full", stat.bg.replace('/10', ''))} 
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
