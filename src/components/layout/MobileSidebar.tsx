'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Users, 
  UserRound, 
  ClipboardList, 
  History, 
  BarChart3, 
  Settings, 
  LogOut,
  X,
  Heart
} from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/utils';
import { CopticCrossWatermark } from '@/components/shared/CopticCrossWatermark';

interface MobileSidebarProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

export function MobileSidebar({ open, setOpen }: MobileSidebarProps) {
  const pathname = usePathname();
  const { t, isRTL } = useLanguage();

  const isPriest = pathname.startsWith('/priest');
  const isServant = pathname.startsWith('/servant');

  const adminNavItems = [
    { name: t('nav.dashboard'), href: '/admin/dashboard', icon: LayoutDashboard },
    { name: t('nav.people'), href: '/admin/people', icon: Users },
    { name: t('nav.servants'), href: '/admin/servants', icon: Heart },
    { name: t('nav.assignments'), href: '/admin/assignments', icon: ClipboardList },
    { name: t('nav.followup'), href: '/admin/followup', icon: History },
    { name: t('nav.reports'), href: '/admin/reports', icon: BarChart3 },
    { name: t('nav.settings'), href: '/admin/settings', icon: Settings },
  ];

  const priestNavItems = [
    { name: t('nav.dashboard'), href: '/priest/dashboard', icon: LayoutDashboard },
    { name: t('nav.servants'), href: '/priest/servants', icon: Heart },
    { name: t('nav.people'), href: '/priest/people', icon: Users },
    { name: t('nav.reports'), href: '/priest/reports', icon: BarChart3 },
    { name: t('nav.settings'), href: '/priest/settings', icon: Settings },
  ];

  const servantNavItems = [
    { name: t('nav.dashboard'), href: '/servant/dashboard', icon: LayoutDashboard },
    { name: t('nav.assignments'), href: '/servant/assignments', icon: ClipboardList },
    { name: t('nav.settings'), href: '/servant/settings', icon: Settings },
  ];

  const navItems = isPriest ? priestNavItems : isServant ? servantNavItems : adminNavItems;

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm md:hidden"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: isRTL ? '100%' : '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: isRTL ? '100%' : '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={cn(
              "fixed inset-y-0 z-50 w-full max-w-xs bg-sidebar border-e border-sidebar-border shadow-2xl md:hidden",
              isRTL ? "right-0" : "left-0"
            )}
          >


            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20">
                      <CopticCrossWatermark className="w-6 h-6" />
                   </div>
                   <div className="flex flex-col">
                     <span className="font-bold text-sidebar-foreground leading-tight">{t('app.title')}</span>
                     <span className="text-[10px] text-sidebar-foreground/60 uppercase tracking-wider">{t('app.subtitle')}</span>
                   </div>
                </div>
                <button 
                  onClick={() => setOpen(false)}
                  className="p-2 text-sidebar-foreground/60 hover:text-sidebar-foreground"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Navigation */}
              <nav className="flex-1 px-4 space-y-1 mt-4">
                {navItems.map((item) => {
                  const isActive = pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center gap-4 px-4 py-3 rounded-lg transition-all",
                        isActive 
                          ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" 
                          : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                      )}
                    >
                      <item.icon size={22} />
                      <span className="font-medium text-base">{item.name}</span>
                    </Link>
                  );
                })}
              </nav>

              {/* Footer */}
              <div className="p-6 border-t border-sidebar-border">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-lg font-bold border border-primary/20 text-primary">
                    {isPriest ? "مك" : isServant ? "بت" : "MJ"}
                  </div>
                  <div className="flex flex-col text-start">
                    <span className="font-bold text-sidebar-foreground">
                      {isPriest ? (isRTL ? "الأب مكسيموس" : "Fr. Maximus") : isServant ? (isRTL ? "بيتر عزيز" : "Peter Aziz") : (isRTL ? "مجدي يعقوب" : "Magdy Jacob")}
                    </span>
                    <span className="text-xs text-sidebar-foreground/50">
                      {isPriest ? "fr.maximus@martyrs.church" : isServant ? "peter.aziz@martyrs.church" : "magdy.jacob@martyrs.church"}
                    </span>
                  </div>
                </div>
                <button className="flex items-center gap-3 w-full p-3 rounded-lg text-danger hover:bg-danger/10 transition-colors">
                  <LogOut size={20} />
                  <span className="font-medium">{t('nav.logout')}</span>
                </button>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
