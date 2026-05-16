'use client';

import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  UserX, 
  MessageCircle, 
  Clock,
  Calendar
} from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { 
  MonthlyOverviewChart, 
  ServantComparisonChart, 
  AgeDistributionChart, 
  GenderDistributionChart,
  ContactTypeChart,
  ConfessionStatusBarChart
} from '@/components/priest/PriestReportCharts';
import { getUncontactedPeople } from '@/lib/mock-data';
import { AvatarInitials } from '@/components/shared/AvatarInitials';
import { motion } from 'framer-motion';

export default function PriestReportsPage() {
  const { t, language } = useLanguage();
  const uncontacted = getUncontactedPeople(30).slice(0, 10);

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{t('reports.title')}</h1>
        <p className="text-muted-foreground">{t('reports.subtitle')}</p>
      </div>

      {/* Section 1: Monthly Overview */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-card dark:bg-card-dark rounded-3xl border border-border shadow-sm p-6"
      >
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="text-primary" size={20} />
          <h2 className="text-lg font-bold">{t('reports.activity.title')}</h2>
        </div>
        <MonthlyOverviewChart />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Section 2: Servant Comparison */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-card dark:bg-card-dark rounded-3xl border border-border shadow-sm p-6"
        >
          <div className="flex items-center gap-2 mb-6">
            <Users className="text-primary" size={20} />
            <h2 className="text-lg font-bold">{t('report.monthly.servants_activity')}</h2>
          </div>
          <ServantComparisonChart />
        </motion.div>

        {/* Section 4: Contact Type Breakdown */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-card dark:bg-card-dark rounded-3xl border border-border shadow-sm p-6"
        >
          <div className="flex items-center gap-2 mb-6">
            <MessageCircle className="text-primary" size={20} />
            <h2 className="text-lg font-bold">{t('servant.dashboard.followup_status')}</h2>
          </div>
          <ContactTypeChart />
        </motion.div>
      </div>

      {/* Section 3: People Demographics */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-card dark:bg-card-dark rounded-3xl border border-border shadow-sm p-6"
      >
        <div className="flex items-center gap-2 mb-6">
          <BarChart3 className="text-primary" size={20} />
          <h2 className="text-lg font-bold">{t('priest.reports.demographics')}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <p className="text-sm font-bold text-muted-foreground mb-4 text-center">{t('reports.demographics.age')}</p>
            <AgeDistributionChart />
          </div>
          <div>
            <p className="text-sm font-bold text-muted-foreground mb-4 text-center">{t('reports.demographics.gender')}</p>
            <GenderDistributionChart />
          </div>
        </div>
      </motion.div>

      {/* Section 5: Confession Status */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-card dark:bg-card-dark rounded-3xl border border-border shadow-sm p-6"
      >
        <div className="flex items-center gap-2 mb-6">
          <Calendar className="text-primary" size={20} />
          <h2 className="text-lg font-bold">{t('priest.reports.confession_status')}</h2>
        </div>
        <ConfessionStatusBarChart />
      </motion.div>

      {/* Section 6: Uncontacted People Table */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-card dark:bg-card-dark rounded-3xl border border-border shadow-sm overflow-hidden"
      >
        <div className="p-6 border-b border-border flex items-center gap-2 bg-danger/5">
          <UserX className="text-danger" size={20} />
          <h2 className="text-lg font-bold text-danger">{t('priest.reports.uncontacted_list')}</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-start">
            <thead>
              <tr className="bg-muted/50 text-muted-foreground text-[10px] uppercase font-bold border-b border-border">
                <th className="px-6 py-4 text-start">{t('people.col.name')}</th>
                <th className="px-6 py-4 text-center">{t('priest.servants.last_activity')}</th>
                <th className="px-6 py-4 text-start">{t('people.col.servant')}</th>
                <th className="px-6 py-4 text-start">{t('people.col.neighborhood')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {uncontacted.map((person) => (
                <tr key={person.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4 font-bold text-sm">
                    {language === 'ar' ? person.nameAr : person.nameEn}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-danger/10 text-danger rounded text-xs font-bold">
                       <Clock size={12} />
                       {person.lastFollowupDate || t('status.never')}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium">
                    {language === 'ar' ? person.servantNameAr : person.servantNameEn}
                  </td>
                  <td className="px-6 py-4 text-xs text-muted-foreground">
                    {language === 'ar' ? person.neighborhoodAr : person.neighborhood}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
