'use client';

import React, { useState } from 'react';
import { UserPlus, CalendarCheck, UserRoundPlus, FileBarChart2, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/utils';
import { QuickActionModal } from './QuickActionModal';
import { AddServantModal } from '@/components/servants/AddServantModal';
import { AddPersonModal } from '@/components/people/AddPersonModal';
import { useRouter } from 'next/navigation';

export function QuickActions() {
  const { t, language } = useLanguage();
  const router = useRouter();
  const [modalType, setModalType] = useState<'log-followup' | 'log-servant-followup' | null>(null);
  const [isAddServantModalOpen, setIsAddServantModalOpen] = useState(false);
  const [isAddPersonModalOpen, setIsAddPersonModalOpen] = useState(false);

  const actions = [
    {
      id: 'add-person',
      label: t('quick_actions.add_person'),
      icon: UserPlus,
      color: 'bg-[var(--gold)]',
      onClick: () => setIsAddPersonModalOpen(true)
    },
    {
      id: 'log-followup',
      label: t('quick_actions.add_followup'),
      icon: CalendarCheck,
      color: 'bg-[var(--purple)]',
      onClick: () => setModalType('log-followup')
    },
    {
      id: 'log-servant-followup',
      label: language === 'ar' ? "تسجيل افتقاد خادم" : "Log Servant Follow-up",
      icon: ShieldCheck,
      color: 'bg-indigo-600',
      onClick: () => setModalType('log-servant-followup')
    },
    {
      id: 'add-servant',
      label: t('quick_actions.add_servant'),
      icon: UserRoundPlus,
      color: 'bg-[var(--success)]',
      onClick: () => setIsAddServantModalOpen(true)
    },
    {
      id: 'generate-report',
      label: t('quick_actions.generate_report'),
      icon: FileBarChart2,
      color: 'bg-[var(--crimson)]',
      onClick: () => router.push('/admin/reports/monthly')
    }
  ];

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {actions.map((action) => (
          <button
            key={action.id}
            onClick={action.onClick}
            className={cn(
              "flex flex-col items-center justify-center gap-3 p-4 rounded-2xl transition-all active:scale-95 shadow-sm hover:shadow-md border border-transparent",
              action.color,
              "text-white"
            )}
          >
            <div className="rounded-xl bg-white/20 p-2 group-hover:scale-110 transition-transform">
              <action.icon size={24} />
            </div>
            <span className="text-xs font-bold text-center leading-tight">
              {action.label}
            </span>
          </button>
        ))}
      </div>

      <QuickActionModal 
        isOpen={!!modalType} 
        onClose={() => setModalType(null)} 
        type={modalType} 
      />

      <AddPersonModal 
        isOpen={isAddPersonModalOpen}
        onClose={() => setIsAddPersonModalOpen(false)}
      />

      <AddServantModal 
        isOpen={isAddServantModalOpen}
        onClose={() => setIsAddServantModalOpen(false)}
      />
    </>
  );
}
