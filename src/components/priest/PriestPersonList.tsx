'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Search, 
  Filter, 
  User, 
  MapPin, 
  Calendar,
  Phone,
  MessageSquare,
  Home,
  CheckCircle2,
  XCircle,
  ChevronRight,
  ChevronLeft,
  ChevronsLeft,
  ChevronsRight,
  MoreVertical
} from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { mockPeople, getLatestHomeVisitDate } from '@/lib/mock-data';
import { getAvatarColor } from '@/lib/date-utils';
import { AvatarInitials } from '@/components/shared/AvatarInitials';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { getVisitStatus, getConfessionStatus, getPersonStatus } from '@/lib/person-utils';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export function PriestPersonList() {
  const { t, language, isRTL } = useLanguage();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 20;

  const filteredPeople = mockPeople.filter(p => 
    p.nameAr.toLowerCase().includes(search.toLowerCase()) || 
    p.nameEn.toLowerCase().includes(search.toLowerCase()) ||
    p.phone.includes(search)
  );

  const paginatedPeople = filteredPeople.slice((page - 1) * pageSize, page * pageSize);
  const totalPages = Math.ceil(filteredPeople.length / pageSize);

  const getContactIcon = (type: string) => {
    switch (type) {
      case 'visit': return <Home size={14} className="text-success" />;
      case 'call': return <Phone size={14} className="text-blue-500" />;
      case 'message': return <MessageSquare size={14} className="text-amber-500" />;
      default: return null;
    }
  };

  return (
    <div className="bg-card dark:bg-card-dark rounded-2xl border border-border shadow-sm overflow-hidden flex flex-col">
      {/* Search & Filters */}
      <div className="p-4 border-b border-border space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute start-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder={t('people.search')}
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-input bg-background text-sm focus:ring-2 focus:ring-primary outline-none transition-all"
            />
          </div>
          <div className="flex flex-wrap gap-2">
             <select className="px-3 py-2 rounded-xl border border-input bg-background text-xs outline-none focus:ring-2 focus:ring-primary min-w-[120px]">
                <option value="">{t('people.filter.neighborhood')}</option>
                <option value="Maadi">Maadi</option>
                <option value="Heliopolis">Heliopolis</option>
             </select>
             <select className="px-3 py-2 rounded-xl border border-input bg-background text-xs outline-none focus:ring-2 focus:ring-primary min-w-[120px]">
                <option value="">{t('people.filter.servant')}</option>
             </select>
             <select className="px-3 py-2 rounded-xl border border-input bg-background text-xs outline-none focus:ring-2 focus:ring-primary min-w-[100px]">
                <option value="">{t('people.filter.gender')}</option>
             </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-start">
          <thead>
            <tr className="bg-muted/50 text-muted-foreground text-[10px] uppercase tracking-wider border-b border-border">
              <th className="px-4 py-3 text-start font-bold">{t('people.col.name')}</th>
              <th className="px-4 py-3 text-center font-bold">{t('people.col.age')}</th>
              <th className="px-4 py-3 text-center font-bold">{t('people.filter.gender')}</th>
              <th className="px-4 py-3 text-start font-bold">{t('people.col.neighborhood')}</th>
              <th className="px-4 py-3 text-start font-bold">{t('people.col.servant')}</th>
              <th className="px-4 py-3 text-start font-bold">{language === 'ar' ? 'آخر زيارة منزلية' : 'Last Home Visit'}</th>
              <th className="px-4 py-3 text-center font-bold">{t('profile.last_confession')}</th>
              <th className="px-4 py-3 text-center font-bold">{t('profile.friday_mass')}</th>
              <th className="px-4 py-3 text-center font-bold">{t('people.col.status')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {paginatedPeople.map((person, index) => (
              <tr 
                key={person.id}
                className="hover:bg-primary/5 transition-colors group"
              >
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <Link href={`/priest/people/${person.id}`} className="shrink-0">
                      <AvatarInitials 
                        name={language === 'ar' ? person.nameAr : person.nameEn} 
                        color={getAvatarColor(person.birthDate)}
                        className="w-8 h-8 text-[10px] group-hover:scale-110 transition-all duration-500"
                      />
                    </Link>
                    <div className="flex flex-col min-w-0">
                      <Link 
                        href={`/priest/people/${person.id}`}
                        className="font-bold text-sm truncate group-hover:text-primary transition-colors hover:underline underline-offset-4"
                      >
                        {language === 'ar' ? person.nameAr : person.nameEn}
                      </Link>
                      <span className="text-[10px] text-muted-foreground">{person.phone}</span>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 text-center text-sm font-medium">{person.age}</td>
                <td className="px-4 py-4 text-center text-xs">
                   {person.gender === 'male' ? t('gender.male') : t('gender.female')}
                </td>
                <td className="px-4 py-4 text-start text-xs whitespace-nowrap">
                  {language === 'ar' ? person.neighborhoodAr : person.neighborhood}
                </td>
                <td className="px-4 py-4 text-start text-xs font-medium">
                  <Link 
                    href={`/priest/servants/${person.servantId}`}
                    className="hover:text-primary transition-colors hover:underline underline-offset-4"
                  >
                    {language === 'ar' ? person.servantNameAr : person.servantNameEn}
                  </Link>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <Home size={14} className="text-primary" />
                    <span className="text-xs font-bold">
                      {getLatestHomeVisitDate(person.id) ? getLatestHomeVisitDate(person.id) : '-'}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-4 text-center">
                   <div className={cn(
                     "inline-flex text-[10px] font-bold px-2 py-0.5 rounded",
                     getConfessionStatus(person) === 'regular' ? "bg-success/10 text-success" : 
                     getConfessionStatus(person) === 'irregular' ? "bg-warning/10 text-warning" : "bg-danger/10 text-danger"
                   )}>
                     {person.lastConfessionDate || '-'}
                   </div>
                </td>
                <td className="px-4 py-4 text-center">
                   {person.attendsFridayMass ? (
                     <CheckCircle2 size={16} className="text-success mx-auto" />
                   ) : (
                     <XCircle size={16} className="text-danger/40 mx-auto" />
                   )}
                </td>
                <td className="px-4 py-4 text-center">
                   <StatusBadge variant={getPersonStatus(person)} className="text-[10px] h-5" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="p-4 border-t border-border bg-muted/20 flex items-center justify-between mt-auto">
        <p className="text-xs text-muted-foreground">
          {t('people.showing')} <span className="font-bold text-foreground">{(page-1)*pageSize + 1}</span>-
          <span className="font-bold text-foreground">{Math.min(page*pageSize, filteredPeople.length)}</span> {t('people.of')} 
          <span className="font-bold text-foreground"> {filteredPeople.length}</span>
        </p>
        
        <div className="flex items-center gap-1">
           <button 
             disabled={page === 1}
             onClick={() => setPage(1)}
             className="p-2 rounded-lg hover:bg-card disabled:opacity-30 transition-colors"
           >
             {isRTL ? <ChevronsRight size={16} /> : <ChevronsLeft size={16} />}
           </button>
           <button 
             disabled={page === 1}
             onClick={() => setPage(prev => prev - 1)}
             className="p-2 rounded-lg hover:bg-card disabled:opacity-30 transition-colors"
           >
             {isRTL ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
           </button>
           <div className="flex items-center gap-1 px-2">
              <span className="text-xs font-bold">{page}</span>
              <span className="text-xs text-muted-foreground">/</span>
              <span className="text-xs text-muted-foreground">{totalPages}</span>
           </div>
           <button 
             disabled={page === totalPages}
             onClick={() => setPage(prev => prev + 1)}
             className="p-2 rounded-lg hover:bg-card disabled:opacity-30 transition-colors"
           >
             {isRTL ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
           </button>
           <button 
             disabled={page === totalPages}
             onClick={() => setPage(totalPages)}
             className="p-2 rounded-lg hover:bg-card disabled:opacity-30 transition-colors"
           >
             {isRTL ? <ChevronsLeft size={16} /> : <ChevronsRight size={16} />}
           </button>
        </div>
      </div>
    </div>
  );
}
