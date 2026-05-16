'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Cake, Star, ChevronRight, ChevronLeft } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { getUpcomingBirthdays, CURRENT_SERVANT_ID } from '@/lib/mock-data';
import { AvatarInitials } from '@/components/shared/AvatarInitials';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export function BirthdayAlert() {
  const { t, language, isRTL } = useLanguage();
  const birthdays = getUpcomingBirthdays(CURRENT_SERVANT_ID);

  if (birthdays.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-gold/10 rounded-lg text-gold">
            <Cake size={20} />
          </div>
          <h2 className="text-xl font-black text-foreground">
            {t('servant.dashboard.upcoming_birthdays')}
          </h2>
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
        {birthdays.map((person, index) => (
          <motion.div
            key={person.personId}
            initial={{ opacity: 0, x: isRTL ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex-shrink-0 w-[280px] group relative bg-card border border-border/50 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all hover:border-gold/30 overflow-hidden"
          >
            {/* Gold Ribbon/Star Icon */}
            <div className="absolute -right-2 -top-2 p-4 bg-gold/10 rounded-full text-gold group-hover:scale-125 transition-transform">
              <Star size={16} fill="currentColor" />
            </div>

            <div className="flex items-center gap-4">
              <AvatarInitials 
                name={language === 'ar' ? person.nameAr : person.nameEn}
                initials={person.avatarInitials}
                color={person.avatarColor}
                size="lg"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-foreground truncate">
                  <Link 
                    href={`/servant/assignments/${person.personId}`}
                    className="hover:text-gold transition-colors hover:underline underline-offset-4"
                  >
                    {language === 'ar' ? person.nameAr : person.nameEn}
                  </Link>
                </h3>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <Cake size={12} className="text-gold" />
                  {new Date(person.birthday).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', { day: 'numeric', month: 'long' })}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <span className={cn(
                "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider",
                person.daysRemaining <= 3 ? "bg-danger/10 text-danger animate-pulse" : "bg-gold/10 text-gold"
              )}>
                {t('servant.dashboard.days_remaining').replace('{days}', person.daysRemaining.toString())}
              </span>
              
              <div className="p-1.5 rounded-lg bg-secondary group-hover:bg-gold group-hover:text-gold-foreground transition-colors">
                {isRTL ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
