'use client';

import React from 'react';
import Link from 'next/link';
import { 
  MoreHorizontal, 
  Eye, 
  Pencil, 
  Trash2, 
  ArrowUpDown,
  Phone,
  MapPin,
  AlertTriangle,
  Home
} from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { mockPeople, mockServants, getLatestHomeVisitDate } from '@/lib/mock-data';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { getVisitStatus, getPersonStatus } from '@/lib/person-utils';
import { AvatarInitials } from '@/components/shared/AvatarInitials';
import { EditPersonModal } from './EditPersonModal';
import { Person } from '@/types';
import { WhatsAppButton } from '@/components/shared/WhatsAppButton';
import { calculateAge, isBirthdaySoon, getAvatarColor } from '@/lib/date-utils';

interface PeopleTableProps {
  people: Person[];
}

export function PeopleTable({ people }: PeopleTableProps) {
  const { t, language, isRTL } = useLanguage();
  const [selectedPerson, setSelectedPerson] = React.useState<Person | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = React.useState(false);

  const handleEditClick = (person: Person) => {
    setSelectedPerson(person);
    setIsEditModalOpen(true);
  };

  return (
    <div className="rounded-2xl border bg-card overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-muted/50 text-[10px] uppercase tracking-wider text-muted-foreground font-bold border-b">
            <tr>
              <th className="px-6 py-4 text-start">
                <button className="flex items-center gap-1 hover:text-foreground transition-colors">
                  {t('people.col.name')}
                  <ArrowUpDown size={12} />
                </button>
              </th>
              <th className="px-4 py-4 text-start">{t('people.col.phone')}</th>
              <th className="px-4 py-4 text-start">{t('people.col.neighborhood')}</th>
              <th className="px-4 py-4 text-start">{t('people.col.servant')}</th>
              <th className="px-4 py-4 text-center">{language === 'ar' ? 'آخر زيارة منزلية' : 'Last Home Visit'}</th>
              <th className="px-6 py-4 text-end">{t('people.col.actions')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {people.map((person) => (
              <tr key={person.id} className="group hover:bg-muted/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <AvatarInitials 
                      initials={language === 'ar' ? person.nameAr[0] : person.nameEn[0]} 
                      color={getAvatarColor(person.birthDate)}
                      size="sm"
                    />
                    <div className="flex flex-col min-w-0">
                      <span className="text-sm font-bold text-foreground truncate flex items-center gap-2">
                        {language === 'ar' ? person.nameAr : person.nameEn}
                        {isBirthdaySoon(person.birthDate) && (
                          <AlertTriangle size={14} className="text-yellow-500 fill-yellow-500/10" />
                        )}
                      </span>
                      <span className="text-[10px] text-muted-foreground truncate">
                        {calculateAge(person.birthDate)} {t('profile.years')} • {language === 'ar' ? person.jobAr : person.job}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Phone size={12} className="text-primary/60" />
                      <span className="font-medium tabular-nums">{person.phone}</span>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin size={12} className="text-primary/60" />
                    <span className="truncate">{language === 'ar' ? person.neighborhoodAr : person.neighborhood}</span>
                  </div>
                </td>
                <td className="px-4 py-4">
                   <div className="flex flex-col group/servant">
                      <select 
                        className="text-xs font-bold text-foreground bg-transparent border-none focus:ring-0 cursor-pointer hover:text-primary transition-colors appearance-none"
                        defaultValue={person.servantId}
                      >
                        {mockServants.map(s => (
                          <option key={s.id} value={s.id}>
                            {language === 'ar' ? s.nameAr : s.nameEn}
                          </option>
                        ))}
                      </select>
                      <span className="text-[9px] text-muted-foreground opacity-0 group-hover/servant:opacity-100 transition-opacity">
                        {t('forms.change_servant')}
                      </span>
                   </div>
                </td>
                <td className="px-4 py-4 text-center">
                  <div className="flex flex-col items-center">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-foreground">
                       <Home size={12} className="text-primary" />
                       {getLatestHomeVisitDate(person.id) || '-'}
                    </div>
                    <StatusBadge variant={getVisitStatus(person)} className="mt-1" />
                  </div>
                </td>
                <td className="px-6 py-4 text-end">
                   <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link 
                        href={`/admin/people/${person.id}`}
                        className="p-1.5 rounded-lg hover:bg-primary/10 text-primary transition-colors"
                        title={t('people.action.view')}
                      >
                        <Eye size={16} />
                      </Link>
                      <button 
                        onClick={() => handleEditClick(person)}
                        className="p-1.5 rounded-lg hover:bg-[var(--gold)]/10 text-[var(--gold)] transition-colors"
                        title={t('people.action.edit')}
                      >
                        <Pencil size={16} />
                      </button>
                      <button 
                        className="p-1.5 rounded-lg hover:bg-danger/10 text-danger transition-colors"
                        title={t('people.action.delete')}
                      >
                        <Trash2 size={16} />
                      </button>
                   </div>
                   <div className="group-hover:hidden">
                      <button className="p-1.5 rounded-lg text-muted-foreground">
                        <MoreHorizontal size={16} />
                      </button>
                   </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-4 border-t flex items-center justify-between bg-muted/20">
         <p className="text-xs text-muted-foreground font-medium">
            {t('people.showing')} <span className="text-foreground">1-10</span> {t('people.of')} <span className="text-foreground">32</span> {t('people.results')}
         </p>
         <div className="flex gap-2">
            <button className="px-3 py-1.5 rounded-lg border bg-background text-xs font-bold text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50" disabled>
               {t('common.prev')}
            </button>
            <button className="px-3 py-1.5 rounded-lg border bg-background text-xs font-bold text-foreground hover:bg-muted transition-colors">
               {t('common.next')}
            </button>
         </div>
      </div>

      {selectedPerson && (
        <EditPersonModal 
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          person={selectedPerson}
        />
      )}
    </div>
  );
}
