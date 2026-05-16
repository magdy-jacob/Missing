'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, UserPlus, Heart, Search, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { mockPeople } from '@/lib/mock-data';
import { AvatarInitials } from '@/components/shared/AvatarInitials';
import { cn } from '@/lib/utils';

interface AddFamilyMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddFamilyMemberModal({ isOpen, onClose }: AddFamilyMemberModalProps) {
  const { t, language, isRTL } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPersonId, setSelectedPersonId] = useState<string | null>(null);
  const [relation, setRelation] = useState('son');
  const [isSuccess, setIsSuccess] = useState(false);

  const filteredPeople = mockPeople.filter(p => 
    (language === 'ar' ? p.nameAr : p.nameEn).toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPersonId) return;
    
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 1500);
  };

  const relations = [
    { id: 'father', label: t('family.relation.father') },
    { id: 'mother', label: t('family.relation.mother') },
    { id: 'son', label: t('family.relation.son') },
    { id: 'daughter', label: t('family.relation.daughter') },
    { id: 'brother', label: t('family.relation.brother') },
    { id: 'sister', label: t('family.relation.sister') },
    { id: 'husband', label: t('family.relation.husband') },
    { id: 'wife', label: t('family.relation.wife') },
  ];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-lg bg-card rounded-[2.5rem] shadow-2xl overflow-hidden border border-border/50 flex flex-col max-h-[85vh]"
        >
          {/* Header */}
          <div className="p-6 bg-secondary/30 border-b border-border/50 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                <UserPlus size={24} />
              </div>
              <h3 className="text-xl font-bold">{t('profile.family')}</h3>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-secondary rounded-full transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="overflow-y-auto p-8 flex-1">
            {isSuccess ? (
              <div className="py-20 text-center space-y-4">
                <div className="w-20 h-20 bg-success-500 rounded-full flex items-center justify-center text-white mx-auto">
                   <CheckCircle2 size={48} />
                </div>
                <h4 className="text-2xl font-black">{t('common.save')}!</h4>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Search Person */}
                <div className="space-y-3">
                  <label className="text-sm font-bold text-muted-foreground flex items-center gap-2">
                    <Search size={14} />
                    {t('forms.select_person')}
                  </label>
                  <input 
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-5 py-3 bg-secondary/50 border rounded-2xl outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder={t('people.search')}
                  />
                  
                  <div className="max-h-48 overflow-y-auto border rounded-2xl divide-y bg-muted/10">
                    {filteredPeople.slice(0, 10).map(p => (
                      <div 
                        key={p.id}
                        onClick={() => setSelectedPersonId(p.id)}
                        className={cn(
                          "flex items-center gap-3 p-3 cursor-pointer transition-colors",
                          selectedPersonId === p.id ? "bg-primary/10 border-primary" : "hover:bg-muted/30"
                        )}
                      >
                        <AvatarInitials 
                          initials={language === 'ar' ? p.nameAr[0] : p.nameEn[0]} 
                          color={p.gender === 'male' ? 'var(--purple)' : 'var(--crimson)'}
                        />
                        <span className="text-sm font-bold">{language === 'ar' ? p.nameAr : p.nameEn}</span>
                        {selectedPersonId === p.id && <CheckCircle2 size={16} className="ms-auto text-primary" />}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Select Relation */}
                <div className="space-y-3">
                  <label className="text-sm font-bold text-muted-foreground flex items-center gap-2">
                    <Heart size={14} />
                    {t('forms.relation_type')}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {relations.map(rel => (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => setRelation(rel.id)}
                        className={cn(
                          "px-4 py-2 rounded-xl text-xs font-bold border transition-all",
                          relation === rel.id ? "bg-primary text-white border-primary shadow-md" : "bg-muted/30 text-muted-foreground hover:bg-muted/50 border-transparent"
                        )}
                      >
                        {rel.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={onClose} className="flex-1 py-4 bg-secondary rounded-2xl font-bold">{t('forms.cancel')}</button>
                  <button 
                    type="submit" 
                    disabled={!selectedPersonId}
                    className="flex-1 py-4 bg-primary text-white rounded-2xl font-black shadow-lg shadow-primary/20 disabled:opacity-50"
                  >
                    {t('forms.submit')}
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
