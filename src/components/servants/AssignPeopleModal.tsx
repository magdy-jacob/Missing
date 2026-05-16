'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/hooks/useLanguage';
import { X, Search, Check, Save, Users, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';
import { mockPeople } from '@/lib/mock-data';
import { AvatarInitials } from '@/components/shared/AvatarInitials';
import { showAlert } from '@/lib/alerts';
import Swal from 'sweetalert2';

interface AssignPeopleModalProps {
  isOpen: boolean;
  onClose: () => void;
  servantId: string;
  assignedPersonIds: string[];
}

export function AssignPeopleModal({ isOpen, onClose, servantId, assignedPersonIds }: AssignPeopleModalProps) {
  const { t, language, isRTL } = useLanguage();
  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>(assignedPersonIds);

  // Filter people for the selection list
  const filteredPeople = useMemo(() => {
    return mockPeople.filter(person => {
      const matchesSearch = 
        person.nameAr.toLowerCase().includes(search.toLowerCase()) ||
        person.nameEn.toLowerCase().includes(search.toLowerCase()) ||
        person.phone.includes(search);
      return matchesSearch;
    });
  }, [search]);

  const togglePerson = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) 
        ? prev.filter(pId => pId !== id) 
        : [...prev, id]
    );
  };

  const selectAll = () => {
    const visibleIds = filteredPeople.map(p => p.id);
    const allVisibleSelected = visibleIds.every(id => selectedIds.includes(id));
    
    if (allVisibleSelected) {
      setSelectedIds(prev => prev.filter(id => !visibleIds.includes(id)));
    } else {
      setSelectedIds(prev => Array.from(new Set([...prev, ...visibleIds])));
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-background/80 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-card rounded-[2rem] border shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
        >
          {/* Header */}
          <div className="p-6 border-b bg-muted/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
               <div className="p-2.5 rounded-2xl bg-primary/10 text-primary">
                  <Users size={20} />
               </div>
               <div>
                  <h2 className="text-xl font-bold text-foreground">
                    {language === 'ar' ? 'تكليف أشخاص للخدمة' : 'Assign People to Servant'}
                  </h2>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                     {selectedIds.length} {t('assignments.count')} {language === 'ar' ? 'مختارين' : 'selected'}
                  </p>
               </div>
            </div>
            <button 
              onClick={onClose}
              className="p-2 rounded-full hover:bg-muted text-muted-foreground transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Search & Select All Bar */}
          <div className="p-4 border-b bg-muted/5 space-y-4">
             <div className="relative">
                <Search className={cn(
                  "absolute top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4",
                  isRTL ? "right-4" : "left-4"
                )} />
                <input 
                  type="text"
                  placeholder={language === 'ar' ? 'بحث بالاسم أو الهاتف...' : 'Search by name or phone...'}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className={cn(
                    "w-full h-11 bg-background border rounded-xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm",
                    isRTL ? "pr-10 pl-4" : "pl-10 pr-4"
                  )}
                />
             </div>
             
             <div className="flex items-center justify-between px-2">
                <button 
                  onClick={selectAll}
                  className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
                >
                   <Check size={14} />
                   {language === 'ar' ? 'تحديد الكل الظاهر' : 'Select All Visible'}
                </button>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                   <Filter size={12} />
                   <span>{filteredPeople.length} {language === 'ar' ? 'شخص متاح' : 'people available'}</span>
                </div>
             </div>
          </div>

          {/* Selection List */}
          <div className="flex-1 overflow-y-auto p-2">
             <div className="grid gap-1">
                {filteredPeople.map((person) => {
                  const isSelected = selectedIds.includes(person.id);
                  return (
                    <button
                      key={person.id}
                      onClick={() => togglePerson(person.id)}
                      className={cn(
                        "flex items-center justify-between p-3 rounded-2xl transition-all border group text-start",
                        isSelected 
                          ? "bg-primary/5 border-primary/20 shadow-sm" 
                          : "bg-transparent border-transparent hover:bg-muted/50"
                      )}
                    >
                      <div className="flex items-center gap-4">
                         <div className={cn(
                           "w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all",
                           isSelected ? "bg-primary border-primary" : "border-muted-foreground/30"
                         )}>
                            {isSelected && <Check size={12} className="text-white" />}
                         </div>
                         <AvatarInitials 
                           initials={language === 'ar' ? person.nameAr[0] : person.nameEn[0]} 
                           color={person.gender === 'male' ? 'var(--purple)' : 'var(--crimson)'}
                           size="sm"
                         />
                         <div className="min-w-0">
                            <p className={cn(
                              "text-sm font-bold transition-colors",
                              isSelected ? "text-primary" : "text-foreground"
                            )}>
                               {language === 'ar' ? person.nameAr : person.nameEn}
                            </p>
                            <p className="text-[10px] text-muted-foreground truncate">
                               {person.phone} • {language === 'ar' ? person.neighborhoodAr : person.neighborhood}
                            </p>
                         </div>
                      </div>
                      
                      {person.servantId && !isSelected && (
                        <span className="text-[9px] font-bold text-muted-foreground bg-muted px-2 py-0.5 rounded-full whitespace-nowrap">
                           {language === 'ar' ? `خادم حالي: ${person.servantNameAr}` : `Current: ${person.servantNameEn}`}
                        </span>
                      )}
                    </button>
                  );
                })}
                {filteredPeople.length === 0 && (
                   <div className="py-20 text-center space-y-4">
                      <div className="p-4 bg-muted/50 rounded-full w-fit mx-auto text-muted-foreground/30">
                         <Search size={32} />
                      </div>
                      <p className="text-sm font-medium text-muted-foreground italic">
                         {language === 'ar' ? 'لم يتم العثور على نتائج للبحث' : 'No results found for your search'}
                      </p>
                   </div>
                )}
             </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t bg-muted/20 flex items-center justify-between">
             <div className="text-xs text-muted-foreground">
                <span className="font-bold text-foreground">{selectedIds.length}</span> {language === 'ar' ? 'أشخاص سيتم تكليفهم' : 'people will be assigned'}
             </div>
             <div className="flex gap-3">
                <button 
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl border bg-background text-sm font-bold text-muted-foreground hover:bg-muted transition-all"
                >
                  {t('modal.cancel')}
                </button>
                <button 
                  onClick={async () => {
                    const result = await Swal.fire({
                      title: language === 'ar' ? 'تأكيد التكليف؟' : 'Confirm Assignment?',
                      text: language === 'ar' ? `هل تريد حفظ تكليف ${selectedIds.length} شخص لهذا الخادم؟` : `Do you want to assign ${selectedIds.length} people to this servant?`,
                      icon: 'question',
                      showCancelButton: true,
                      confirmButtonText: language === 'ar' ? 'نعم، كلف' : 'Yes, assign',
                      cancelButtonText: language === 'ar' ? 'إلغاء' : 'Cancel',
                      confirmButtonColor: '#4A235A',
                      cancelButtonColor: '#d33',
                      customClass: {
                        popup: 'rounded-3xl',
                        confirmButton: 'rounded-xl px-6 py-2 font-bold',
                        cancelButton: 'rounded-xl px-6 py-2 font-bold'
                      }
                    });

                    if (result.isConfirmed) {
                      showAlert(
                        language === 'ar' ? 'تم التكليف!' : 'Assigned!',
                        language === 'ar' ? 'تم تحديث تكليفات الخادم بنجاح.' : 'Servant assignments updated successfully.',
                        'success',
                        language
                      );
                      onClose();
                    }
                  }}
                  className="flex items-center gap-2 px-8 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-bold shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
                >
                  <Save size={18} />
                  {language === 'ar' ? 'حفظ التكليفات' : 'Save Assignments'}
                </button>
             </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
