'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Search,
  Heart, 
  ChevronRight,
  ArrowRight,
  ArrowLeft,
  Calendar,
  Users,
  AlertTriangle
} from 'lucide-react';
import { isBirthdaySoon, getAvatarColor } from '@/lib/date-utils';
import { useLanguage } from '@/hooks/useLanguage';
import { mockServants } from '@/lib/mock-data';
import { AvatarInitials } from '@/components/shared/AvatarInitials';
import { ProgressBar } from '@/components/shared/ProgressBar';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function PriestServantsPage() {
  const { t, language, isRTL } = useLanguage();
  const [search, setSearch] = useState('');

  const filteredServants = mockServants.filter(s => 
    s.nameAr.toLowerCase().includes(search.toLowerCase()) || 
    s.nameEn.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{t('servants.title')}</h1>
          <p className="text-muted-foreground">{t('servants.subtitle')}</p>
        </div>
      </div>

      {/* Search Bar (Only Name) */}
      <div className="bg-card dark:bg-card-dark p-2 rounded-2xl border border-border shadow-sm">
        <div className="relative group">
          <Search className={cn(
            "absolute top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground transition-colors group-focus-within:text-primary",
            isRTL ? "right-4" : "left-4"
          )} />
          <input
            type="text"
            placeholder={t('servants.search')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={cn(
              "w-full h-12 rounded-xl border-2 border-transparent bg-secondary/50 py-2 text-sm shadow-inner transition-all focus:ring-4 focus:ring-primary/10 focus:border-primary/30 outline-none",
              isRTL ? "pr-12 pl-4" : "pl-12 pr-4"
            )}
            dir={isRTL ? 'rtl' : 'ltr'}
          />
        </div>
      </div>

      {/* Servants Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServants.map((servant, index) => {
          const rate = Math.round((servant.visitedCount / servant.assignedCount) * 100);
          return (
            <motion.div
              key={servant.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="bg-card dark:bg-card-dark rounded-2xl border border-border shadow-sm overflow-hidden hover:shadow-md transition-all group"
            >
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-4">
                  <AvatarInitials 
                    name={language === 'ar' ? servant.nameAr : servant.nameEn} 
                    color={getAvatarColor(servant.birthDate, servant.avatarColor)}
                    className="w-16 h-16 text-xl shadow-md border-2 border-primary/10 transition-colors duration-500"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-lg truncate flex items-center gap-2">
                      {language === 'ar' ? servant.nameAr : servant.nameEn}
                      {isBirthdaySoon(servant.birthDate) && (
                        <AlertTriangle size={16} className="text-yellow-500 fill-yellow-500/10" />
                      )}
                    </h3>
                    <p className="text-xs text-primary font-bold uppercase tracking-wider">{language === 'ar' ? servant.roleAr : servant.role}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                      <Heart size={12} />
                      {language === 'ar' ? servant.neighborhoodAr : servant.neighborhood}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center pt-2">
                  <div className="p-2 rounded-xl bg-muted/50">
                    <p className="text-[10px] text-muted-foreground uppercase font-bold">{t('servant_progress.assigned')}</p>
                    <p className="text-lg font-bold">{servant.assignedCount}</p>
                  </div>
                  <div className="p-2 rounded-xl bg-success/10 text-success">
                    <p className="text-[10px] uppercase font-bold opacity-70">{t('servant_progress.visited')}</p>
                    <p className="text-lg font-bold">{servant.visitedCount}</p>
                  </div>
                  <div className="p-2 rounded-xl bg-primary/10 text-primary">
                    <p className="text-[10px] uppercase font-bold opacity-70">{t('nav.followup')}</p>
                    <p className="text-lg font-bold">{servant.visitedCount}</p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold">
                    <span>{t('priest.servants.completion')}</span>
                    <span>{rate}%</span>
                  </div>
                  <ProgressBar 
                    value={rate} 
                    className="h-2"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} />
                    {servant.lastActivityDate}
                  </span>
                  
                </div>
              </div>

              <div className="p-4 bg-muted/30 border-t border-border group-hover:bg-primary/5 transition-colors">
                <Link 
                  href={`/priest/servants/${servant.id}`}
                  className="w-full flex items-center justify-center gap-2 text-sm font-bold text-primary hover:gap-3 transition-all"
                >
                  {t('people.action.view')}
                  {isRTL ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
                </Link>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
