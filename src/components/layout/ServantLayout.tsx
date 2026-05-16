'use client';

import React, { useState } from 'react';
import { ServantSidebar } from './ServantSidebar';
import { Navbar } from './Navbar';
import { MobileSidebar } from './MobileSidebar';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';

interface ServantLayoutProps {
  children: React.ReactNode;
}

export function ServantLayout({ children }: ServantLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { dir, t } = useLanguage();
  const pathname = usePathname();

  return (
    <div className="flex h-screen overflow-hidden bg-background" dir={dir}>
      {/* Desktop Sidebar */}
      <ServantSidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      {/* Mobile Sidebar */}
      <MobileSidebar open={mobileOpen} setOpen={setMobileOpen} />

      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top Navbar */}
        <Navbar onMenuClick={() => setMobileOpen(true)} />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-6 lg:p-8">
           <div className="mx-auto max-w-7xl animate-in fade-in slide-in-from-bottom-4 duration-500">
              {children}
           </div>
        </main>
      </div>
    </div>
  );
}
