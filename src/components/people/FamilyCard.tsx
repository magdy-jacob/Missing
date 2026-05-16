'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/hooks/useLanguage';
import { FamilyMember } from '@/types';
import { Users, Phone, ChevronRight } from 'lucide-react';
import { AvatarInitials } from '@/components/shared/AvatarInitials';
import { mockPeople } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { getAvatarColor } from '@/lib/date-utils';
import { AddFamilyMemberModal } from './AddFamilyMemberModal';

interface FamilyCardProps {
  members: FamilyMember[];
  readOnly?: boolean;
}

export function FamilyCard({ members, readOnly = false }: FamilyCardProps) {
  const { t, language, isRTL } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isPriest = typeof window !== 'undefined' && window.location.pathname.includes('/priest');
  const baseUrl = isPriest ? '/priest/people' : '/admin/people';

  return (
    <>
      <div className="rounded-2xl border bg-card p-6 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b pb-4">
          <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
            <Users size={20} className="text-primary" />
            {t('profile.family')}
          </h3>
          <span className="px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-[10px] font-bold">
             {members.length} Total
          </span>
        </div>

        <div className="grid gap-4">
          {members.map((m) => {
            const member = mockPeople.find(p => p.id === m.personId);
            if (!member) return null;
            
            return (
              <Link 
                key={m.personId} 
                href={`${baseUrl}/${m.personId}`}
                className="flex items-center gap-4 p-3 rounded-xl border bg-muted/20 hover:bg-muted/40 transition-colors group cursor-pointer"
              >
                <AvatarInitials 
                  initials={language === 'ar' ? member.nameAr[0] : member.nameEn[0]} 
                  color={getAvatarColor(member.birthDate)}
                  size="sm"
                />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-foreground truncate group-hover:text-primary transition-colors">
                      {language === 'ar' ? member.nameAr : member.nameEn}
                    </h4>
                    <span className="text-[10px] font-bold text-primary uppercase">
                       {language === 'ar' ? m.relationAr : m.relation}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-0.5">
                     <span className="text-[10px] text-muted-foreground">
                       {member.age} {t('profile.years')}
                     </span>
                     {member.phone && (
                       <div 
                         onClick={(e) => {
                           e.preventDefault();
                           e.stopPropagation();
                           window.location.href = `tel:${member.phone}`;
                         }}
                         className="flex items-center gap-1 text-[10px] text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                       >
                         <Phone size={10} className="text-primary/60" />
                         {member.phone}
                       </div>
                     )}
                  </div>
                </div>
                
                <ChevronRight size={14} className={cn("text-muted-foreground transition-transform group-hover:translate-x-1", isRTL ? "rotate-180 group-hover:-translate-x-1" : "")} />
              </Link>
            );
          })}

          {members.length === 0 && (
            <div className="py-8 text-center bg-muted/10 border-2 border-dashed rounded-xl">
               <p className="text-xs text-muted-foreground italic">No family members registered</p>
            </div>
          )}
        </div>

        {!readOnly && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="w-full py-2.5 rounded-xl border border-dashed border-primary/30 text-primary text-xs font-bold hover:bg-primary/5 transition-colors"
          >
             + {t('people.add')} {t('profile.family')}
          </button>
        )}
      </div>

      <AddFamilyMemberModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
}
