'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users, 
  UserRound, 
  ClipboardList, 
  History, 
  BarChart3, 
  Settings, 
  LogOut,
  ChevronRight,
  ChevronLeft,
  Heart
} from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/utils';
import { CopticCrossWatermark } from '@/components/shared/CopticCrossWatermark';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

export function Sidebar({ collapsed, setCollapsed }: SidebarProps) {
  const pathname = usePathname();
  const { t, isRTL } = useLanguage();

  const isAdmin = pathname.startsWith('/admin');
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
    { name: t('nav.assignments'), href: '/priest/assignments', icon: ClipboardList },
    { name: t('nav.followup'), href: '/priest/followup', icon: History },
    { name: t('nav.reports'), href: '/priest/reports', icon: BarChart3 },
    { name: t('nav.settings'), href: '/priest/settings', icon: Settings },
  ];

  const navItems = isPriest ? priestNavItems : adminNavItems;

  return (
    <aside 
      className={cn(
        "hidden md:flex flex-col h-screen sticky top-0 bg-sidebar border-inline-end border-sidebar-border sidebar-transition z-40 relative",
        collapsed ? "w-20" : "w-64"
      )}
    >

      {/* Header */}
      <div className="p-6 flex items-center justify-between overflow-hidden">
        {!collapsed && (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20">
               <CopticCrossWatermark className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sidebar-foreground leading-tight truncate max-w-[140px]">{t('app.title')}</span>
              <span className="text-[10px] text-sidebar-foreground/60 uppercase tracking-wider truncate">{t('app.subtitle')}</span>
            </div>
          </div>
        )}
        {collapsed && (
           <div className="w-10 h-10 mx-auto bg-primary rounded-xl flex items-center justify-center text-primary-foreground">
              <CopticCrossWatermark className="w-6 h-6" />
           </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-1 mt-4 overflow-y-auto overflow-x-hidden">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group relative",
                isActive 
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" 
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
              )}
            >
              <item.icon size={20} className={cn("flex-shrink-0", isActive ? "" : "group-hover:scale-110 transition-transform")} />
              {!collapsed && <span className="font-medium text-sm truncate">{item.name}</span>}
              
              {collapsed && (
                <div className={cn(
                  "absolute start-full ms-2 px-2 py-1 bg-sidebar-foreground text-sidebar text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 shadow-xl",
                  isRTL ? "right-full mr-2 left-auto" : ""
                )}>
                  {item.name}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer / Profile */}
       <div className="p-4 mt-auto">
          <Link 
            href={isPriest ? "/priest/settings" : "/admin/settings"}
            className={cn(
              "block rounded-2xl transition-all duration-300 relative z-10 hover:bg-sidebar-accent",
              collapsed ? "p-1" : "p-3 bg-sidebar-accent/50 border border-sidebar-border shadow-inner backdrop-blur-sm"
            )}
          >
            {!collapsed ? (
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary font-bold border border-primary/20 shadow-sm shrink-0">
                     {isPriest ? "مك" : "MJ"}
                  </div>
                  <div className="flex flex-col min-w-0 flex-1 text-start">
                     <span className="text-sm font-bold text-sidebar-foreground truncate">
                       {isPriest ? (isRTL ? "الأب مكسيموس" : "Fr. Maximus") : (isRTL ? "مجدي يعقوب" : "Magdy Jacob")}
                     </span>
                     <span className="text-[10px] text-sidebar-foreground/50 truncate">
                       {isPriest ? "fr.maximus@martyrs.church" : "magdy.jacob@martyrs.church"}
                     </span>
                  </div>
               </div>
            ) : (
               <div className="flex flex-col items-center gap-4 py-2">
                 <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary font-bold border border-primary/20">
                    {isPriest ? "مك" : "MJ"}
                 </div>
               </div>
            )}
          </Link>
         
         {/* Logout Button (separate from Link) */}
         {!collapsed && (
           <button 
             onClick={(e) => {
               e.preventDefault();
               window.confirm('Logout?') && (window.location.href = '/');
             }}
             className="absolute bottom-10 end-8 p-2 text-sidebar-foreground/40 hover:text-danger hover:bg-danger/10 rounded-lg transition-all shrink-0 z-20"
           >
              <LogOut size={16} />
           </button>
         )}
      </div>

      {/* Collapse Toggle Button */}
      <button 
        onClick={() => setCollapsed(!collapsed)}
        className={cn(
          "absolute top-8 -end-4 w-9 h-9 bg-primary text-primary-foreground rounded-xl flex items-center justify-center shadow-2xl border-2 border-background z-[60] hover:scale-110 active:scale-95 transition-all group hover:bg-gold-dark",
          "hidden md:flex"
        )}
        title={collapsed ? "Expand" : "Collapse"}
      >
        <div className={cn("transition-transform duration-500 ease-in-out", collapsed ? "" : "rotate-180")}>
          {isRTL ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </div>
      </button>
    </aside>
  );
}
