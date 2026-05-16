'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/hooks/useLanguage';
import { getServantsProgress } from '@/lib/mock-data';
import { ProgressBar } from '@/components/shared/ProgressBar';
import { AvatarInitials } from '@/components/shared/AvatarInitials';
import { motion } from 'framer-motion';
import { getAvatarColor } from '@/lib/date-utils';

export function PriestServantList() {
  const { t, isRTL, language } = useLanguage();
  const servants = getServantsProgress();

  return (
    <div className="bg-card dark:bg-card-dark rounded-2xl border border-border shadow-sm overflow-hidden">
      <div className="p-6 border-b border-border">
        <h3 className="text-lg font-bold">{t('servant_progress.title')}</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-start">
          <thead>
            <tr className="bg-muted/50 text-muted-foreground text-xs uppercase tracking-wider">
              <th className="px-6 py-4 text-start font-semibold">{t('servant_progress.servant')}</th>
              <th className="px-6 py-4 text-center font-semibold">{t('servant_progress.assigned')}</th>
              <th className="px-6 py-4 text-center font-semibold">{t('servant_progress.visited')}</th>
              <th className="px-6 py-4 text-center font-semibold">{t('reports.activity.calls')}</th>
              <th className="px-6 py-4 text-center font-semibold">{t('reports.activity.messages')}</th>
              <th className="px-6 py-4 text-start font-semibold w-48">{t('servant_progress.progress')}</th>
              <th className="px-6 py-4 text-start font-semibold">{t('priest.servants.last_activity')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {servants.map((servant, index) => (
              <motion.tr 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.03 }}
                key={servant.id}
                className="hover:bg-muted/30 transition-colors cursor-pointer group"
              >
                <td className="px-6 py-4">
                  <Link href={`/priest/servants/${servant.id}`} className="flex items-center gap-3">
                    <AvatarInitials 
                      name={language === 'ar' ? servant.nameAr : servant.nameEn} 
                      color={getAvatarColor(servant.birthDate, servant.avatarColor)}
                      className="w-10 h-10 shadow-sm group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="flex flex-col">
                      <span className="font-bold text-sm text-foreground group-hover:text-primary transition-colors underline-offset-4 hover:underline">
                        {language === 'ar' ? servant.nameAr : servant.nameEn}
                      </span>
                    </div>
                  </Link>
                </td>
                <td className="px-6 py-4 text-center font-medium">{servant.assignedCount}</td>
                <td className="px-6 py-4 text-center text-success font-medium">{servant.visitedCount}</td>
                <td className="px-6 py-4 text-center text-blue-500 font-medium">
                  {/* Mocking breakdown data as it's not in the helper yet */}
                  {Math.floor(servant.visitedCount * 0.6)}
                </td>
                <td className="px-6 py-4 text-center text-amber-500 font-medium">
                  {Math.floor(servant.visitedCount * 0.4)}
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex justify-between text-[10px] font-bold">
                      <span>{servant.completionRate}%</span>
                    </div>
                    
                    <ProgressBar 
                      value={servant.completionRate} 
                      className="h-2"
                    />
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-muted-foreground whitespace-nowrap">
                  {servant.lastActivity}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
