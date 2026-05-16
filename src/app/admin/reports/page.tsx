'use client';

import React, { useMemo } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useLanguage } from '@/hooks/useLanguage';
import { mockPeople, mockFollowupNotes } from '@/lib/mock-data';
import { 
  BarChart3, 
  PieChart, 
  TrendingUp, 
  Users, 
  Phone, 
  Home, 
  MessageSquare, 
  Cake, 
  GraduationCap, 
  Briefcase,
  AlertCircle,
  Calendar,
  Male,
  Female
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function ReportsPage() {
  const { t, language, isRTL } = useLanguage();

  // ── Stats Calculation ──────────────────────────────────────────
  const stats = useMemo(() => {
    const now = new Date();
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const currentMonth = now.getMonth();

    // Activity stats (this week)
    const recentNotes = mockFollowupNotes.filter(n => new Date(n.date) >= oneWeekAgo);
    const weeklyCalls = recentNotes.filter(n => n.type === 'call').length;
    const weeklyVisits = recentNotes.filter(n => n.type === 'visit').length;
    const weeklyMessages = recentNotes.filter(n => n.type === 'message').length;

    // Demographics
    const total = mockPeople.length;
    const males = mockPeople.filter(p => p.gender === 'male').length;
    const females = mockPeople.filter(p => p.gender === 'female').length;

    // Education (University graduates)
    const universityKeywords = ['University', 'BSc', 'BA', 'MD', 'PhD', 'MBA', 'PharmD', 'بكالوريوس', 'دكتوراه', 'ماجستير', 'جامعة'];
    const grads = mockPeople.filter(p => 
      universityKeywords.some(kw => p.education.includes(kw) || p.educationAr.includes(kw))
    ).length;

    // Employment
    const working = mockPeople.filter(p => 
      !p.job.toLowerCase().includes('student') && 
      !p.jobAr.includes('طالب') && 
      !p.job.toLowerCase().includes('retired') &&
      !p.jobAr.includes('متقاعد')
    ).length;

    // Age groups
    const ageGroups = {
      children: mockPeople.filter(p => p.age < 12).length,
      youth: mockPeople.filter(p => p.age >= 12 && p.age < 30).length,
      adults: mockPeople.filter(p => p.age >= 30 && p.age < 60).length,
      elderly: mockPeople.filter(p => p.age >= 60).length,
    };

    // Birthdays
    const birthdaysThisMonth = mockPeople.filter(p => new Date(p.birthDate).getMonth() === currentMonth).length;

    // Spiritual
    const regularAttendance = mockPeople.filter(p => p.attendsFridayMass).length;

    // Gaps
    const missedFollowups = mockPeople.filter(p => p.visitStatus === 'overdue' || p.visitStatus === 'never').length;

    return {
      weeklyCalls,
      weeklyVisits,
      weeklyMessages,
      males,
      females,
      grads,
      working,
      ageGroups,
      birthdaysThisMonth,
      regularAttendance,
      missedFollowups,
      total
    };
  }, []);

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1 }
    })
  };

  return (
    <DashboardLayout>
      <div className="space-y-10 max-w-7xl mx-auto pb-10">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-black text-foreground tracking-tight flex items-center gap-4">
            <BarChart3 size={40} className="text-[var(--crimson)]" />
            {t('reports.title')}
          </h1>
          <p className="text-muted-foreground text-lg">{t('reports.subtitle')}</p>
        </div>

        {/* ── Row 1: Activity Stats ────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard 
            title={t('reports.activity.visits')} 
            value={stats.weeklyVisits} 
            icon={<Home size={24} />} 
            color="bg-primary" 
            subtitle="Last 7 days"
            index={0}
          />
          <StatCard 
            title={t('reports.activity.calls')} 
            value={stats.weeklyCalls} 
            icon={<Phone size={24} />} 
            color="bg-blue-500" 
            subtitle="Last 7 days"
            index={1}
          />
          <StatCard 
            title={t('reports.activity.messages')} 
            value={stats.weeklyMessages} 
            icon={<MessageSquare size={24} />} 
            color="bg-gold-500" 
            subtitle="Last 7 days"
            index={2}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* ── Row 2: Demographics ────────────────────────────────── */}
          <div className="bg-card border border-border/50 rounded-[2.5rem] p-8 shadow-sm space-y-8">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Users size={24} className="text-primary" />
              {t('reports.demographics.title')}
            </h2>

            <div className="space-y-8">
              {/* Gender */}
              <div className="space-y-4">
                <div className="flex justify-between text-sm font-bold">
                  <span>{t('reports.demographics.gender')}</span>
                  <div className="flex gap-4">
                    <span className="text-blue-500">M: {Math.round((stats.males/stats.total)*100)}%</span>
                    <span className="text-pink-500">F: {Math.round((stats.females/stats.total)*100)}%</span>
                  </div>
                </div>
                <div className="h-4 w-full bg-secondary rounded-full overflow-hidden flex shadow-inner">
                  <div className="h-full bg-blue-500" style={{ width: `${(stats.males/stats.total)*100}%` }} />
                  <div className="h-full bg-pink-500" style={{ width: `${(stats.females/stats.total)*100}%` }} />
                </div>
              </div>

              {/* Education & Employment */}
              <div className="grid grid-cols-2 gap-6">
                <div className="p-5 bg-secondary/30 rounded-3xl space-y-2 border border-border/30">
                  <GraduationCap className="text-primary" size={24} />
                  <p className="text-xs font-bold text-muted-foreground uppercase">{t('reports.demographics.university')}</p>
                  <p className="text-3xl font-black text-foreground">{Math.round((stats.grads/stats.total)*100)}%</p>
                </div>
                <div className="p-5 bg-secondary/30 rounded-3xl space-y-2 border border-border/30">
                  <Briefcase className="text-primary" size={24} />
                  <p className="text-xs font-bold text-muted-foreground uppercase">{t('reports.demographics.working')}</p>
                  <p className="text-3xl font-black text-foreground">{stats.working}</p>
                </div>
              </div>

              {/* Age Distribution */}
              <div className="space-y-4">
                <p className="text-sm font-bold">{t('reports.demographics.age')}</p>
                <div className="grid grid-cols-4 gap-2 h-32 items-end">
                  {Object.entries(stats.ageGroups).map(([key, value]) => (
                    <div key={key} className="space-y-2 flex flex-col items-center">
                      <div 
                        className="w-full bg-primary/20 hover:bg-primary/40 transition-colors rounded-t-xl" 
                        style={{ height: `${(value/stats.total)*100 + 10}%` }}
                      >
                        <div className="w-full h-full border-t-2 border-primary" />
                      </div>
                      <span className="text-[10px] font-bold text-muted-foreground uppercase">{key}</span>
                      <span className="text-xs font-black">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── Row 3: Spiritual & Birthdays ───────────────────────── */}
          <div className="bg-card border border-border/50 rounded-[2.5rem] p-8 shadow-sm space-y-8">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Calendar size={24} className="text-[var(--gold-dark)]" />
              {t('reports.spiritual.title')}
            </h2>

            <div className="space-y-8">
              {/* Birthdays Card */}
              <div className="relative overflow-hidden bg-[var(--crimson)]/5 border border-[var(--crimson)]/20 p-6 rounded-3xl flex items-center justify-between">
                <div className="space-y-1 relative z-10">
                  <p className="text-sm font-bold text-[var(--crimson)]">{t('reports.spiritual.birthdays')}</p>
                  <p className="text-5xl font-black text-foreground">{stats.birthdaysThisMonth}</p>
                </div>
                <Cake size={80} className="text-[var(--crimson)] opacity-10 absolute -right-4 -bottom-4 rotate-12" />
                <button className="relative z-10 px-4 py-2 bg-[var(--crimson)] text-white rounded-xl text-xs font-bold shadow-lg hover:scale-105 transition-transform">
                  {t('common.view')}
                </button>
              </div>

              {/* Attendance */}
              <div className="p-6 bg-secondary/30 rounded-3xl border border-border/30 space-y-4">
                <div className="flex items-center justify-between">
                   <p className="font-bold">{t('reports.spiritual.attendance')}</p>
                   <TrendingUp size={20} className="text-success-600" />
                </div>
                <div className="flex items-end gap-2">
                   <p className="text-4xl font-black text-foreground">{Math.round((stats.regularAttendance/stats.total)*100)}%</p>
                   <p className="text-sm text-muted-foreground font-bold pb-1">{t('reports.spiritual.regular')}</p>
                </div>
                <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                   <div className="h-full bg-success-500" style={{ width: `${(stats.regularAttendance/stats.total)*100}%` }} />
                </div>
              </div>

              {/* Follow-up Gaps */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold flex items-center gap-2 text-danger">
                  <AlertCircle size={20} />
                  {t('reports.gaps.title')}
                </h3>
                <div className="flex gap-4">
                   <div className="flex-1 bg-danger/5 border border-danger/20 p-4 rounded-2xl">
                      <p className="text-[10px] font-bold text-danger uppercase mb-1">{t('reports.gaps.missed')}</p>
                      <p className="text-3xl font-black text-foreground">{stats.missedFollowups}</p>
                   </div>
                   <div className="flex-1 bg-secondary/30 border border-border/30 p-4 rounded-2xl">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">{t('reports.gaps.total_people')}</p>
                      <p className="text-3xl font-black text-foreground">{stats.total}</p>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function StatCard({ title, value, icon, color, subtitle, index }: any) {
  return (
    <motion.div 
      custom={index}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0, scale: 0.9 },
        visible: (i: number) => ({ opacity: 1, scale: 1, transition: { delay: i * 0.1 } })
      }}
      className="bg-card border border-border/50 rounded-3xl p-6 shadow-sm flex items-center gap-6 group hover:shadow-md transition-shadow"
    >
      <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg shrink-0", color)}>
        {icon}
      </div>
      <div>
        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{title}</p>
        <p className="text-3xl font-black text-foreground leading-none my-1">{value}</p>
        <p className="text-[10px] font-medium text-muted-foreground italic">{subtitle}</p>
      </div>
    </motion.div>
  );
}
