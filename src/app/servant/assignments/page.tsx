'use client';

import React from 'react';
import { ServantLayout } from '@/components/layout/ServantLayout';
import { ServantAssignmentList } from '@/components/servant/ServantAssignmentList';
import { useLanguage } from '@/hooks/useLanguage';
import { ClipboardList } from 'lucide-react';

export default function AssignmentsPage() {
  const { t } = useLanguage();

  return (
    <ServantLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <div className="w-20 h-20 bg-primary/10 rounded-[2rem] flex items-center justify-center text-primary shadow-inner">
            <ClipboardList size={40} />
          </div>
          <div className="space-y-1">
            <h1 className="text-4xl font-black text-foreground tracking-tight">
              {t('nav.assignments')}
            </h1>
            <p className="text-muted-foreground font-medium text-lg">
              {t('assignments.subtitle')}
            </p>
          </div>
        </div>ٍ

        {/* List */}
        <ServantAssignmentList />
      </div>
    </ServantLayout>
  );
}
