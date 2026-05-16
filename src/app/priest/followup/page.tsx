'use client';

import React from 'react';
import { PriestFollowupLog } from '@/components/priest/PriestFollowupLog';
import { motion } from 'framer-motion';
import { useLanguage } from '@/hooks/useLanguage';
import { History } from 'lucide-react';

export default function PriestFollowupPage() {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex flex-col gap-1"
      >
        <h1 className="text-3xl font-black text-foreground tracking-tight flex items-center gap-3">
          <History size={32} className="text-primary" />
          {t('followup.log_title')}
        </h1>
        <p className="text-muted-foreground">{t('followup.log_subtitle')}</p>
      </motion.div>

      <div className="h-[calc(100vh-200px)] min-h-[600px]">
        <PriestFollowupLog />
      </div>
    </div>
  );
}
