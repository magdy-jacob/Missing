'use client';

import React from 'react';
import { Search, Filter, X } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/utils';

interface FiltersBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedAreas: string[];
  setSelectedAreas: React.Dispatch<React.SetStateAction<string[]>>;
}

export function FiltersBar({ searchQuery, setSearchQuery, selectedAreas, setSelectedAreas }: FiltersBarProps) {
  const { t, isRTL, language } = useLanguage();

  const neighborhoods = [
    { id: 'Maadi', ar: 'المعادي', en: 'Maadi' },
    { id: 'Heliopolis', ar: 'مصر الجديدة', en: 'Heliopolis' },
    { id: 'Shubra', ar: 'شبرا', en: 'Shubra' },
    { id: 'Nasr City', ar: 'مدينة نصر', en: 'Nasr City' },
    { id: 'Dokki', ar: 'الدقي', en: 'Dokki' }
  ];

  const toggleArea = (id: string) => {
    setSelectedAreas(prev => 
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    );
  };

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between bg-card p-4 rounded-2xl border shadow-sm">
      <div className="relative flex-1 max-w-md">
        <Search className={cn(
          "absolute top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground",
          isRTL ? "right-3" : "left-3"
        )} />
        <input
          value={searchQuery}
          placeholder={t('people.search')}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={cn(
            "w-full h-10 rounded-xl border border-input bg-background py-2 text-sm shadow-sm transition-all focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none",
            isRTL ? "pr-10" : "pl-10"
          )}
        />
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-hide">
        <button className="flex items-center gap-2 px-3 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-bold whitespace-nowrap shadow-md shadow-primary/20">
          <Filter size={14} />
          {t('common.filter')}
        </button>
        
        <div className="h-6 w-[1px] bg-border mx-1 hidden md:block" />

        <div className="flex items-center gap-2">
          {neighborhoods.map((area) => (
            <button 
              key={area.id} 
              onClick={() => toggleArea(area.id)}
              className={cn(
                "px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap flex items-center gap-1.5 transition-all border",
                selectedAreas.includes(area.id) 
                  ? "bg-primary/10 border-primary text-primary shadow-sm" 
                  : "bg-muted border-transparent text-muted-foreground hover:bg-muted/80"
              )}
            >
              {language === 'ar' ? area.ar : area.en}
              {selectedAreas.includes(area.id) && <X size={12} />}
            </button>
          ))}
          
          {selectedAreas.length > 0 && (
            <button 
              onClick={() => setSelectedAreas([])}
              className="text-xs font-bold text-danger px-2 hover:underline shrink-0"
            >
              {t('common.clear')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
