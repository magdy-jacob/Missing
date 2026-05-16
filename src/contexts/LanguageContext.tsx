'use client';

import React, { createContext, useCallback, useEffect, useState } from 'react';
import type { Language, LanguageContextType } from '@/types';
import { getTranslation } from '@/lib/translations';

export const LanguageContext = createContext<LanguageContextType>({
  language: 'ar',
  setLanguage: () => {},
  t: (key) => key,
  dir: 'rtl',
  isRTL: true,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('ar');

  useEffect(() => {
    try {
      const stored = localStorage.getItem('church-lang') as Language | null;
      if (stored === 'ar' || stored === 'en') {
        setLanguageState(stored);
      }
    } catch (e) {
      console.warn('LocalStorage access failed', e);
    }
  }, []);

  useEffect(() => {
    // Immediate DOM update for smoother transition
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    
    // Add/remove a class for CSS targeting if needed
    document.documentElement.classList.remove('rtl', 'ltr');
    document.documentElement.classList.add(language === 'ar' ? 'rtl' : 'ltr');
  }, [language]);

  const setLanguage = useCallback((lang: Language) => {
    console.log(`[Language] Switching to: ${lang}`);
    setLanguageState(lang);
    try {
      localStorage.setItem('church-lang', lang);
    } catch (e) {
      console.error('Failed to save language preference', e);
    }
  }, []);

  const t = useCallback((key: string) => getTranslation(key, language), [language]);

  const dir = language === 'ar' ? 'rtl' : 'ltr';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir, isRTL: language === 'ar' }}>
      {children}
    </LanguageContext.Provider>
  );
}

