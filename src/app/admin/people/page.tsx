'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { FiltersBar } from '@/components/dashboard/FiltersBar';
import { PeopleTable } from '@/components/people/PeopleTable';
import { PersonCard } from '@/components/people/PersonCard';
import { useLanguage } from '@/hooks/useLanguage';
import { mockPeople } from '@/lib/mock-data';
import { UserPlus, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { AddPersonModal } from '@/components/people/AddPersonModal';

export default function PeoplePage() {
  const { t, language } = useLanguage();
  const [isAddModalOpen, setIsAddModalOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedAreas, setSelectedAreas] = React.useState<string[]>([]);

  const filteredPeople = mockPeople.filter(person => {
    const matchesSearch = 
      person.nameAr.includes(searchQuery) || 
      person.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      person.phone.includes(searchQuery);
    
    const matchesArea = selectedAreas.length === 0 || selectedAreas.includes(person.neighborhood);
    
    return matchesSearch && matchesArea;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header Section */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">{t('people.title')}</h2>
            <p className="text-muted-foreground">{t('people.subtitle')}</p>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-bold shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
            >
              <UserPlus size={18} />
              {t('people.add')}
            </button>
          </div>
        </div>

        {/* Filters */}
        <FiltersBar 
          searchQuery={searchQuery} 
          setSearchQuery={setSearchQuery} 
          selectedAreas={selectedAreas}
          setSelectedAreas={setSelectedAreas}
        />

        {/* Desktop Table View */}
        <div className="hidden md:block">
           <PeopleTable people={filteredPeople} />
        </div>

        {/* Mobile Grid View */}
        <div className="grid gap-4 md:hidden">
           {filteredPeople.map((person, index) => (
             <motion.div
               key={person.id}
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: index * 0.05 }}
             >
               <PersonCard person={person} />
             </motion.div>
           ))}
        </div>

        <AddPersonModal 
          isOpen={isAddModalOpen} 
          onClose={() => setIsAddModalOpen(false)} 
        />
      </div>
    </DashboardLayout>
  );
}
