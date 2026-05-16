'use client';

import React from 'react';
import { PriestAssignments } from '@/components/priest/PriestAssignments';
import { motion } from 'framer-motion';
import { useLanguage } from '@/hooks/useLanguage';

export default function PriestAssignmentsPage() {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex flex-col gap-1"
      >
        <h1 className="text-3xl font-bold tracking-tight">{t('nav.assignments')}</h1>
        <p className="text-muted-foreground">{t('assignments.subtitle')}</p>
      </motion.div>

      <div className="h-[calc(100vh-200px)] min-h-[600px]">
        <PriestAssignments />
      </div>
    </div>
  );
}
