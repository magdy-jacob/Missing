'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '../../../components/layout/DashboardLayout';
import { useLanguage } from '@/hooks/useLanguage';
import { mockServants } from '@/lib/mock-data';
import { 
  Search, 
  UserPlus, 
  MoreVertical, 
  Phone, 
  Calendar,
  ChevronRight,
  Eye,
  AlertTriangle
} from 'lucide-react';
import { isBirthdaySoon, getAvatarColor } from '@/lib/date-utils';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { AddServantModal } from '@/components/servants/AddServantModal';

export default function ServantsPage() {
  const { t, isRTL, language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const filteredServants = mockServants.filter(servant => 
    servant.nameAr.includes(searchQuery) || 
    servant.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
    servant.phone.includes(searchQuery)
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">{t('servants.title')}</h1>
            <p className="text-muted-foreground">{t('servants.subtitle')}</p>
          </div>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-2xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform active:scale-95"
          >
            <UserPlus size={20} />
            {t('servants.add')}
          </button>
        </div>

        {/* Search & Filters */}
        <div className="bg-card border border-border/50 rounded-3xl p-4 shadow-sm">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" size={20} />
            <input
              type="text"
              placeholder={t('servants.search')}
              className="w-full pl-12 pr-4 py-3 bg-secondary/50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Servants Table/List */}
        <div className="bg-card border border-border/50 rounded-3xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border/50 bg-secondary/30">
                  <th className={`px-6 py-4 text-sm font-semibold text-muted-foreground ${isRTL ? 'text-right' : 'text-left'}`}>
                    {t('servants.col.name')}
                  </th>
                  <th className={`px-6 py-4 text-sm font-semibold text-muted-foreground ${isRTL ? 'text-right' : 'text-left'}`}>
                    {t('servants.col.phone')}
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-muted-foreground">
                    {t('servants.col.assigned')}
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-muted-foreground">
                    {t('servants.col.visited')}
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-muted-foreground">
                    {t('servants.col.last_active')}
                  </th>
                  <th className="px-6 py-4 text-right"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {filteredServants.map((servant, index) => (
                  <motion.tr 
                    key={servant.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-secondary/20 transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold shadow-sm transition-colors duration-500"
                          style={{ backgroundColor: getAvatarColor(servant.birthDate, servant.avatarColor) }}
                        >
                          {servant.avatarInitials}
                        </div>
                        <div>
                          <p className="font-bold text-foreground flex items-center gap-1.5">
                            {language === 'ar' ? servant.nameAr : servant.nameEn}
                            {isBirthdaySoon(servant.birthDate) && (
                              <AlertTriangle size={14} className="text-yellow-500 fill-yellow-500/10" />
                            )}
                          </p>
                          <p className="text-xs text-muted-foreground">ID: {servant.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium">
                      <a 
                        href={`tel:${servant.phone}`}
                        className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group/phone"
                      >
                        <Phone size={14} className="group-hover/phone:animate-pulse" />
                        {servant.phone}
                      </a>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="font-bold text-foreground">{servant.assignedCount}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex flex-col items-center gap-1">
                        <span className="font-bold text-success-600">{servant.visitedCount}</span>
                        <div className="w-16 h-1 bg-secondary rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-green-500" 
                            style={{ width: `${(servant.visitedCount / servant.assignedCount) * 100}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-muted-foreground">
                      <div className="flex items-center justify-center gap-2">
                        <Calendar size={14} />
                        {servant.lastActivityDate}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link 
                          href={`/admin/servants/${servant.id}`}
                          className="p-2 hover:bg-primary/10 text-primary rounded-xl transition-colors"
                          title={t('common.view')}
                        >
                          <Eye size={18} />
                        </Link>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredServants.length === 0 && (
            <div className="py-20 text-center space-y-4">
              <div className="w-20 h-20 bg-secondary/50 rounded-full flex items-center justify-center mx-auto text-muted-foreground">
                <Search size={40} />
              </div>
              <p className="text-muted-foreground font-medium">{t('people.empty')}</p>
            </div>
          )}
        </div>
      </div>

      <AddServantModal 
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
    </DashboardLayout>
  );
}
