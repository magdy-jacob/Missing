'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Search, User } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { LanguageToggle } from '@/components/shared/LanguageToggle';
import { cn } from '@/lib/utils';

interface NavbarProps {
  onMenuClick: () => void;
}

export function Navbar({ onMenuClick }: NavbarProps) {
  const pathname = usePathname();
  const { t, isRTL } = useLanguage();

  // Extract title from pathname
  const getPageTitle = () => {
    const segments = pathname.split('/');
    const isPriest = segments[1] === 'priest';
    const segment = segments[isPriest ? 2 : 1] || 'dashboard';
    return t(`nav.${segment}`);
  };

  const isPriest = pathname.startsWith('/priest');
  const isServant = pathname.startsWith('/servant');

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b bg-background/80 px-4 backdrop-blur-md md:px-8">
      <div className="flex items-center gap-4">
        {/* Mobile Menu Toggle */}
        <button 
          onClick={onMenuClick}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border bg-background text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground md:hidden"
        >
          <Menu size={20} />
        </button>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        {/* Global Search - Hidden on mobile */}
        <div className="relative hidden lg:block">
          <Search className="absolute start-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            type="search"
            placeholder={t('people.search')}
            className="h-9 w-64 rounded-md border border-input bg-background px-9 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1 md:gap-2">
          <LanguageToggle />
          <ThemeToggle />
          
        </div>

        <div className="h-8 w-[1px] bg-border hidden sm:block"></div>

        {/* User Profile Dropdown Placeholder */}
        <Link 
          href={isPriest ? "/priest/settings" : isServant ? "/servant/settings" : "/admin/settings"}
          className="flex items-center gap-2 rounded-full p-1 hover:bg-accent transition-colors"
        >
          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20 font-bold text-xs">
             {isPriest ? "مك" : isServant ? "بت" : "MJ"}
          </div>
          <span className="text-sm font-medium hidden sm:inline-block">
            {isPriest ? (isRTL ? "الأب مكسيموس" : "Fr. Maximus") : isServant ? (isRTL ? "بيتر عزيز" : "Peter Aziz") : (isRTL ? "مجدي يعقوب" : "Magdy Jacob")}
          </span>
        </Link>
      </div>
    </header>
  );
}
