'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Phone, 
  Home, 
  MessageSquare, 
  User,
  Clock,
  ExternalLink,
  Plus
} from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { getChurchWideActivity, mockPeople } from '@/lib/mock-data';
import { AvatarInitials } from '@/components/shared/AvatarInitials';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

export function PriestActivityFeed() {
  const { t, language, isRTL } = useLanguage();
  const [limit, setLimit] = useState(15);
  const activities = getChurchWideActivity(limit);

  const getIcon = (type: string) => {
    switch (type) {
      case 'visit': return <Home size={14} />;
      case 'call': return <Phone size={14} />;
      case 'message': return <MessageSquare size={14} />;
      default: return <User size={14} />;
    }
  };

  const getTypeLabel = (type: string) => {
    return t(`activity.${type}`);
  };

  const getPersonName = (personId: string) => {
    const person = mockPeople.find(p => p.id === personId);
    return person ? (language === 'ar' ? person.nameAr : person.nameEn) : 'Unknown';
  };

  return (
    <div className="bg-card dark:bg-card-dark rounded-2xl border border-border shadow-sm flex flex-col h-full overflow-hidden">
      <div className="p-6 border-b border-border flex items-center justify-between">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <Clock size={20} className="text-primary" />
          {t('activity.title')}
        </h3>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2">
        <div className="space-y-2">
          <AnimatePresence initial={false}>
            {activities.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
              >
                <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 transition-all group border border-transparent hover:border-border">
                  <Link href={`/priest/servants/${activity.servantId}`} className="shrink-0 transition-transform hover:scale-105">
                    <AvatarInitials 
                      name={language === 'ar' ? activity.servantNameAr : activity.servantNameEn} 
                      className="w-10 h-10"
                    />
                  </Link>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center flex-wrap gap-x-1 gap-y-0.5 text-sm">
                      <Link 
                        href={`/priest/servants/${activity.servantId}`}
                        className="font-bold text-foreground hover:text-primary transition-colors underline-offset-4 hover:underline"
                      >
                        {language === 'ar' ? activity.servantNameAr : activity.servantNameEn}
                      </Link>
                      <span className="text-muted-foreground whitespace-nowrap">
                        {getTypeLabel(activity.type)}
                      </span>
                      <Link 
                        href={`/priest/people/${activity.personId}`}
                        className="font-bold text-primary truncate max-w-[120px] hover:text-primary-dark transition-colors underline-offset-4 hover:underline"
                      >
                        {getPersonName(activity.personId)}
                      </Link>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <div className={cn(
                        "flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase",
                        activity.type === 'visit' ? "bg-gold/10 text-gold" : 
                        activity.type === 'call' ? "bg-blue-500/10 text-blue-500" : "bg-amber-500/10 text-amber-500"
                      )}>
                        {getIcon(activity.type)}
                        {activity.type}
                      </div>
                      <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                        <Clock size={10} />
                        {new Date(activity.date).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>

                  <Link href={`/priest/people/${activity.personId}`} className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ExternalLink size={14} className="text-muted-foreground hover:text-primary" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <div className="p-4 border-t border-border mt-auto">
        <button 
          onClick={() => setLimit(prev => prev + 10)}
          className="w-full py-2.5 rounded-xl border border-dashed border-border text-sm font-bold text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-all flex items-center justify-center gap-2"
        >
          <Plus size={16} />
          {t('priest.activity.load_more')}
        </button>
      </div>
    </div>
  );
}
