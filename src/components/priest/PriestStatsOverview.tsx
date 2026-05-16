'use client';

import React from 'react';
import { 
  Users, 
  Heart, 
  CheckCircle, 
  Phone, 
  Home, 
  MessageSquare 
} from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: number | string;
  icon: React.ElementType;
  color: string;
  delay: number;
}

function StatCard({ title, value, icon: Icon, color, delay }: StatCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="bg-card dark:bg-card-dark rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-all group"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground font-medium mb-1">{title}</p>
          <h3 className="text-2xl font-bold tracking-tight">{value}</h3>
        </div>
        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg transition-transform group-hover:scale-110" style={{ backgroundColor: color }}>
          <Icon size={24} />
        </div>
      </div>
    </motion.div>
  );
}

export function PriestStatsOverview() {
  const { t } = useLanguage();

  const stats = [
    { 
      title: t('dashboard.stats.total_people'), 
      value: 1240, 
      icon: Users, 
      color: '#C9A84C' // Gold
    },
    { 
      title: t('dashboard.stats.total_servants'), 
      value: 48, 
      icon: Heart, 
      color: '#4A235A' // Purple
    },
    { 
      title: t('dashboard.stats.visited_month'), 
      value: 312, 
      icon: CheckCircle, 
      color: '#2D7A4F' // Green
    },
    { 
      title: t('reports.activity.calls'), 
      value: 845, 
      icon: Phone, 
      color: '#3B82F6' // Blue
    },
    { 
      title: t('reports.activity.visits'), 
      value: 156, 
      icon: Home, 
      color: '#C9A84C' // Gold
    },
    { 
      title: t('reports.activity.messages'), 
      value: 2100, 
      icon: MessageSquare, 
      color: '#C47C1A' // Warning/Orange
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {stats.map((stat, index) => (
        <StatCard 
          key={index}
          title={stat.title}
          value={stat.value}
          icon={stat.icon}
          color={stat.color}
          delay={index * 0.05}
        />
      ))}
    </div>
  );
}
