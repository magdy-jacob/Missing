'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useLanguage } from '@/hooks/useLanguage';
import { mockServants, mockPeople } from '@/lib/mock-data';
import { 
  ClipboardList, 
  ChevronDown, 
  ChevronUp, 
  User, 
  Users,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const INITIAL_DISPLAY_COUNT = 5;

function ServantAssignmentCard({ servant, people }: { servant: any, people: any[] }) {
  const { t, language, isRTL } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);

  const displayedPeople = isExpanded ? people : people.slice(0, INITIAL_DISPLAY_COUNT);
  const hasMore = people.length > INITIAL_DISPLAY_COUNT;

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border/50 rounded-[2rem] p-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
    >
      {/* Decorative Background */}
      <div 
        className="absolute -right-10 -top-10 w-32 h-32 rounded-full opacity-5 blur-2xl" 
        style={{ backgroundColor: servant.avatarColor }}
      />

      <div className="space-y-6 relative">
        {/* Servant Header */}
        <Link href={`/admin/servants/${servant.id}`} className="flex items-center gap-4 group/servant">
          <div 
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg transition-transform group-hover/servant:scale-105"
            style={{ backgroundColor: servant.avatarColor }}
          >
            {servant.avatarInitials}
          </div>
          <div>
            <h3 className="text-2xl font-black text-foreground tracking-tight group-hover/servant:text-primary transition-colors">
              {language === 'ar' ? servant.nameAr : servant.nameEn}
            </h3>
            <p className="text-primary font-bold text-sm">
              {language === 'ar' ? servant.roleAr : servant.role} • {people.length} {t('assignments.count')}
            </p>
          </div>
        </Link>

        {/* Assigned People List */}
        <div className="space-y-3">
          {people.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              <AnimatePresence mode="popLayout">
                {displayedPeople.map((person, idx) => (
                  <motion.div
                    key={person.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                  >
                    <Link
                      href={`/admin/people/${person.id}`}
                      className="inline-block px-4 py-2 bg-secondary/50 rounded-xl text-sm font-medium text-foreground border border-border/30 hover:bg-primary/10 hover:border-primary/30 hover:text-primary transition-all cursor-pointer"
                    >
                      {language === 'ar' ? person.nameAr : person.nameEn}
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {!isExpanded && hasMore && (
                <div className="px-4 py-2 bg-muted/30 rounded-xl text-sm font-bold text-muted-foreground italic">
                  + {people.length - INITIAL_DISPLAY_COUNT} ...
                </div>
              )}
            </div>
          ) : (
            <p className="text-muted-foreground italic text-sm">{t('assignments.no_people')}</p>
          )}
        </div>

        {/* Toggle Button */}
        {hasMore && (
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 text-sm font-bold text-primary hover:underline transition-all pt-2"
          >
            {isExpanded ? (
              <>
                <ChevronUp size={18} />
                {t('assignments.show_less')}
              </>
            ) : (
              <>
                <ChevronDown size={18} />
                {t('assignments.read_more')}
              </>
            )}
          </button>
        )}
      </div>
    </motion.div>
  );
}

export default function AssignmentsPage() {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServants = mockServants.filter(s => 
    s.nameAr.includes(searchQuery) || 
    s.nameEn.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-8 max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center space-y-4">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center text-primary mx-auto shadow-inner"
          >
            <ClipboardList size={40} />
          </motion.div>
          <div className="space-y-2">
            <h1 className="text-4xl font-black text-foreground tracking-tight">{t('assignments.title')}</h1>
            <p className="text-muted-foreground text-lg">{t('assignments.subtitle')}</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="max-w-xl mx-auto w-full">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" size={20} />
            <input
              type="text"
              placeholder={t('servants.search')}
              className="w-full pl-12 pr-4 py-4 bg-card border border-border/50 rounded-2xl shadow-sm focus:ring-4 focus:ring-primary/10 transition-all outline-none text-lg"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Grid of Servant Cards */}
        <div className="grid gap-8 md:grid-cols-2">
          {filteredServants.map((servant) => {
            const assignments = mockPeople.filter(p => p.servantId === servant.id);
            return (
              <ServantAssignmentCard 
                key={servant.id} 
                servant={servant} 
                people={assignments} 
              />
            );
          })}
        </div>

        {filteredServants.length === 0 && (
          <div className="py-20 text-center text-muted-foreground">
            <p className="text-xl font-medium">No servants found matches your search.</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
