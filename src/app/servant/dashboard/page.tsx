'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ServantLayout } from '@/components/layout/ServantLayout';
import { ServantStatsCards } from '@/components/servant/ServantStatsCards';
import { BirthdayAlert } from '@/components/servant/BirthdayAlert';
import { ServantCharts } from '@/components/servant/ServantCharts';
import { useLanguage } from '@/hooks/useLanguage';
import { 
  getFollowupStatusStats, 
  mockFollowupNotes, 
  CURRENT_SERVANT_ID,
  mockPeople 
} from '@/lib/mock-data';
import { Home, Phone, MessageSquare, History, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function ServantDashboard() {
  const { t, language, isRTL } = useLanguage();
  const statusStats = getFollowupStatusStats(CURRENT_SERVANT_ID);
  
  const recentNotes = mockFollowupNotes
    .filter(n => n.servantId === CURRENT_SERVANT_ID)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'visit': return Home;
      case 'call': return Phone;
      case 'message': return MessageSquare;
      default: return History;
    }
  };

  return (
    <ServantLayout>
      <div className="space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-4xl font-black text-foreground tracking-tight">
              {t('dashboard.welcome')}, Peter!
            </h1>
            <p className="text-muted-foreground font-medium text-lg">
              Here is what's happening with your service today.
            </p>
          </div>
        </div>

        {/* Stats Row */}
        <ServantStatsCards />

        {/* Birthday Alerts */}
        <BirthdayAlert />

        {/* Charts Section */}
        <ServantCharts />

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Follow-up Status Breakdown */}
          <div className="bg-card border border-border/50 rounded-[2.5rem] p-8 shadow-sm space-y-8">
            <h3 className="text-xl font-black text-foreground">
              {t('servant.dashboard.followup_status')}
            </h3>
            
            <div className="space-y-6">
              {statusStats.map((stat, index) => {
                const Icon = getTypeIcon(stat.label.toLowerCase());
                return (
                  <div key={stat.label} className="space-y-2">
                    <div className="flex justify-between items-center text-sm font-bold">
                      <div className="flex items-center gap-2">
                        <Icon size={16} style={{ color: stat.color }} />
                        <span className="text-foreground">{language === 'ar' ? stat.labelAr : stat.label}</span>
                      </div>
                      <span className="text-muted-foreground">{stat.count} ({stat.percentage}%)</span>
                    </div>
                    <div className="h-3 w-full bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${stat.percentage}%` }}
                        transition={{ delay: 0.5 + index * 0.1, duration: 1 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: stat.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-card border border-border/50 rounded-[2.5rem] p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-black text-foreground">
                {t('servant.dashboard.recent_activity')}
              </h3>
              <Link 
                href="/servant/assignments"
                className="text-primary font-bold text-sm flex items-center gap-1 hover:underline"
              >
                {t('servant.dashboard.view_all')}
                {isRTL ? <ArrowRight size={14} className="rotate-180" /> : <ArrowRight size={14} />}
              </Link>
            </div>

            <div className="space-y-4">
              {recentNotes.map((note, index) => {
                const person = mockPeople.find(p => p.id === note.personId);
                const Icon = getTypeIcon(note.type);
                return (
                  <motion.div
                    key={note.id}
                    initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-secondary/30 border border-border/50 hover:border-primary/20 transition-all"
                  >
                    <div className={cn(
                      "p-3 rounded-xl bg-background shadow-sm text-primary"
                    )}>
                      <Icon size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-foreground truncate">
                        {person ? (language === 'ar' ? person.nameAr : person.nameEn) : 'Unknown'}
                      </h4>
                      <p className="text-xs text-muted-foreground line-clamp-1">
                        {language === 'ar' ? (note.notesAr || note.notes) : note.notes}
                      </p>
                    </div>
                    <div className="text-[10px] font-bold text-muted-foreground whitespace-nowrap bg-background px-2 py-1 rounded-lg">
                      {new Date(note.date).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US')}
                    </div>
                  </motion.div>
                );
              })}

              {recentNotes.length === 0 && (
                <p className="text-center py-10 text-muted-foreground italic font-medium">
                  {t('activity.empty')}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </ServantLayout>
  );
}
