'use client';
import { useLanguage } from '@/hooks/useLanguage';

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  
  const handleToggle = () => {
    const nextLang = language === 'ar' ? 'en' : 'ar';
    setLanguage(nextLang);
  };

  return (
    <button 
      id="language-toggle"
      onClick={handleToggle}
      className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold border border-[var(--gold)]/40 hover:bg-[var(--gold)]/10 text-[var(--gold)] transition-all active:scale-90"
    >
      <span className="min-w-[40px] text-center">
        {language === 'ar' ? 'EN' : 'عربي'}
      </span>
    </button>
  );
}
