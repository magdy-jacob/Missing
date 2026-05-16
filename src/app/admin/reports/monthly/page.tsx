'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useLanguage } from '@/hooks/useLanguage';
import { mockPeople, mockFollowupNotes, mockServants } from '@/lib/mock-data';
import { 
  Printer, 
  Download, 
  Calendar, 
  CheckCircle, 
  Users, 
  Heart,
  TrendingUp,
  Award
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function MonthlyReportPage() {
  const { t, language } = useLanguage();
  
  // Calculate stats for current month
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const monthlyNotes = mockFollowupNotes.filter(n => {
    const d = new Date(n.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  const stats = {
    totalFollowups: monthlyNotes.length,
    visits: monthlyNotes.filter(n => n.type === 'visit').length,
    calls: monthlyNotes.filter(n => n.type === 'call').length,
    newPeople: mockPeople.filter(p => new Date(p.birthDate).getFullYear() === 2024).length, // Mock "new" logic
    attendance: Math.round((mockPeople.filter(p => p.attendsFridayMass).length / mockPeople.length) * 100),
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-8 pb-20">
        {/* Actions Header (Hidden on Print) */}
        <div className="flex items-center justify-between print:hidden">
          <div className="space-y-1">
            <h1 className="text-3xl font-black text-foreground">{t('report.monthly.title')}</h1>
            <p className="text-muted-foreground">{t('report.monthly.priest_view')}</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={handlePrint}
              className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-2xl font-bold shadow-lg hover:scale-105 transition-transform"
            >
              <Printer size={20} />
              {t('report.monthly.export_pdf')}
            </button>
          </div>
        </div>

        {/* The Report Card (The actual printable area) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white text-black rounded-[2.5rem] shadow-xl overflow-hidden border border-border p-10 sm:p-16 space-y-12 print:shadow-none print:border-none print:p-0"
          id="printable-report"
        >
          {/* Official Header */}
          <div className="flex justify-between items-start border-b-4 border-primary pb-8">
            <div className="space-y-2">
               <h2 className="text-4xl font-black tracking-tight">{t('app.title')}</h2>
               <p className="text-xl font-bold text-gray-600">{t('report.monthly.title')}</p>
               <div className="flex items-center gap-2 text-primary font-bold">
                  <Calendar size={20} />
                  <span>{new Intl.DateTimeFormat(language === 'ar' ? 'ar-EG' : 'en-US', { month: 'long', year: 'numeric' }).format(now)}</span>
               </div>
            </div>
            <div className="w-24 h-24 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
               {/* Placeholder for Church Logo */}
               <Award size={64} />
            </div>
          </div>

          {/* Section 1: Overview Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <ReportStat label={t('report.monthly.summary')} value={stats.totalFollowups} icon={<Heart />} />
            <ReportStat label={t('reports.activity.visits')} value={stats.visits} icon={<CheckCircle />} />
            <ReportStat label={t('report.monthly.new_members')} value={stats.newPeople} icon={<Users />} />
            <ReportStat label={t('reports.spiritual.attendance')} value={`${stats.attendance}%`} icon={<TrendingUp />} />
          </div>

          {/* Section 2: Detailed Analysis */}
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-black border-l-4 border-primary pl-4">{t('report.monthly.stats.title')}</h3>
              <div className="space-y-4">
                 <div className="p-4 bg-gray-50 rounded-2xl flex justify-between items-center">
                    <span className="font-bold text-gray-700">{t('reports.activity.calls')}</span>
                    <span className="text-2xl font-black">{stats.calls}</span>
                 </div>
                 <div className="p-4 bg-gray-50 rounded-2xl flex justify-between items-center">
                    <span className="font-bold text-gray-700">{t('followup.priority.high')}</span>
                    <span className="text-2xl font-black text-red-600">{monthlyNotes.filter(n => n.priority === 'high').length}</span>
                 </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-black border-l-4 border-primary pl-4">{t('report.monthly.servants_activity')}</h3>
              <div className="space-y-3">
                 {mockServants.slice(0, 4).map(s => (
                   <div key={s.id} className="flex items-center justify-between text-sm">
                      <span className="font-bold">{language === 'ar' ? s.nameAr : s.nameEn}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                           <div className="h-full bg-primary" style={{ width: `${(s.visitsCount / 50) * 100}%` }} />
                        </div>
                        <span className="font-bold w-8 text-end">{s.visitsCount}</span>
                      </div>
                   </div>
                 ))}
              </div>
            </div>
          </div>

          {/* Footer Footer */}
          <div className="pt-12 border-t border-gray-200 mt-12 text-center text-gray-400 italic">
             <p>{t('app.title')} - {new Date().toLocaleDateString()}</p>
          </div>
        </motion.div>
      </div>

      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-report, #printable-report * {
            visibility: visible;
          }
          #printable-report {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            margin: 0;
            padding: 0;
          }
          .DashboardLayout {
            padding: 0 !important;
          }
        }
      `}</style>
    </DashboardLayout>
  );
}

function ReportStat({ label, value, icon }: any) {
  return (
    <div className="space-y-2">
      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-2">
        {icon}
      </div>
      <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">{label}</p>
      <p className="text-3xl font-black">{value}</p>
    </div>
  );
}
