'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Calendar, ShieldAlert, User, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import Link from 'next/link';
import { mockAlerts } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

export function AlertsPanel() {
  const { t, language, isRTL } = useLanguage();

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'overdue_visit': return <Calendar size={18} />;
      case 'missed_mass': return <AlertCircle size={18} />;
      case 'no_confession': return <ShieldAlert size={18} />;
      default: return <AlertCircle size={18} />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-danger text-white border-danger/20';
      case 'medium': return 'bg-warning text-white border-warning/20';
      case 'low': return 'bg-blue-500 text-white border-blue-500/20';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
          <ShieldAlert size={20} className="text-danger" />
          {t('alerts.title')}
        </h3>
      </div>

      <div className="grid gap-3">
        {mockAlerts.map((alert, index) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={cn(
              "group relative overflow-hidden rounded-xl border bg-card p-4 shadow-sm hover:shadow-md transition-all",
              "border-l-4",
              alert.severity === 'high' ? "border-l-danger" : "border-l-warning"
            )}
          >
            <div className="flex items-start gap-4">
              <div className={cn(
                "mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                alert.severity === 'high' ? "bg-danger/10 text-danger" : "bg-warning/10 text-warning"
              )}>
                {getAlertIcon(alert.type)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-foreground truncate">
                      <Link 
                        href={`/admin/people/${alert.personId}`}
                        className="hover:text-primary transition-colors underline-offset-4 hover:underline"
                      >
                        {language === 'ar' ? alert.personNameAr : alert.personNameEn}
                      </Link>
                    </h4>
                    <span className="text-[10px] font-bold uppercase text-muted-foreground">
                      {alert.daysSince} {t('alerts.days')}
                    </span>
                  </div>
  
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                    {t(`alerts.${alert.type}`)} — {alert.daysSince} {t('alerts.days')} ago
                  </p>
  
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <div className="h-5 w-5 rounded-full bg-muted flex items-center justify-center text-[10px] text-muted-foreground border border-border">
                         <User size={10} />
                      </div>
                      <Link 
                        href={`/admin/servants/${alert.servantId}`}
                        className="text-[10px] font-medium text-muted-foreground hover:text-primary transition-colors hover:underline"
                      >
                        Servant: {language === 'ar' ? alert.servantNameAr : alert.servantNameEn}
                      </Link>
                    </div>
                  
                  <Link 
                    href={`/admin/people/${alert.personId}`}
                    className="text-xs font-bold text-primary flex items-center gap-1 group-hover:underline"
                  >
                    {t('alerts.view')}
                    <ChevronRight size={14} className={isRTL ? 'rotate-180' : ''} />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {mockAlerts.length === 0 && (
        <div className="py-12 text-center border-2 border-dashed rounded-2xl bg-muted/20">
          <p className="text-sm text-muted-foreground">{t('alerts.empty')}</p>
        </div>
      )}
    </div>
  );
}
