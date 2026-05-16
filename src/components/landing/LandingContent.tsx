'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/hooks/useLanguage';
import Link from 'next/link';
import { 
  ShieldCheck, 
  Users, 
  Activity, 
  BarChart3, 
  ArrowRight,
  UserCheck,
  Zap,
  Globe,
  Lock,
  Heart
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { LanguageToggle } from '@/components/shared/LanguageToggle';

export default function LandingContent() {
  const { t, language, isRTL } = useLanguage();

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/30 selection:text-primary">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20">
                <Activity size={24} />
             </div>
             <div className="flex flex-col">
                <span className="font-black text-xl tracking-tight leading-none">{t('app.title')}</span>
                <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">{t('app.subtitle')}</span>
             </div>
          </div>
          <div className="flex items-center gap-4">
             <LanguageToggle />
             <Link 
               href="/admin/dashboard" 
               className="hidden sm:flex px-6 py-2.5 bg-primary text-primary-foreground rounded-xl font-bold text-sm hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20"
             >
               {t('dashboard.title')}
             </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/3" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20">
                <Zap size={16} />
                <span className="text-xs font-black uppercase tracking-widest">Digital Transformation for Ministry</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-black tracking-tight leading-[1.1]">
                {language === 'ar' ? (
                  <>
                    نظام <span className="text-primary">الافتقاد</span> الذكى<br />
                    لرعاية أفضل لشعب الكنيسة
                  </>
                ) : (
                  <>
                    Smart <span className="text-primary">Follow-up</span> System<br />
                    for Better Pastoral Care
                  </>
                )}
              </h1>
              
              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                {language === 'ar' ? 
                  "منصة رقمية متكاملة تساعد الكنيسة في تنظيم ملفات الشعب، متابعة نشاط الخدام، وتسهيل التواصل الروحي بين الكاهن وأبناء الرعية بطريقة حديثة وآمنة." : 
                  "An integrated digital platform that helps the church organize member records, track servant activity, and facilitate spiritual communication between the priest and the congregation in a modern and secure way."
                }
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <Link 
                  href="/admin/dashboard" 
                  className="px-8 py-4 bg-primary text-primary-foreground rounded-[2rem] font-black uppercase tracking-widest text-sm flex items-center gap-3 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/20 group"
                >
                  {language === 'ar' ? 'ابدأ الاستخدام الآن' : 'Get Started Now'}
                  <ArrowRight size={18} className={cn("transition-transform group-hover:translate-x-1", isRTL ? "rotate-180" : "")} />
                </Link>
              </div>

              <div className="flex items-center gap-6 pt-8 border-t border-border/50">
                 <div className="flex -space-x-3">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-secondary flex items-center justify-center font-bold text-xs">
                        {String.fromCharCode(64 + i)}
                      </div>
                    ))}
                 </div>
                 <div className="text-sm">
                    <p className="font-bold text-foreground">Trusted by 20+ Churches</p>
                    <p className="text-muted-foreground">Digitalizing the pastoral experience</p>
                 </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full scale-75" />
              <img 
                src="/church_system_hero_1778522736810.png" 
                alt="System Preview" 
                className="relative z-10 w-full h-auto rounded-[3rem] shadow-2xl border border-border/50"
              />
              
              {/* Floating Cards */}
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 -right-10 bg-card p-6 rounded-3xl shadow-xl border border-border/50 z-20 hidden xl:block"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center text-green-500">
                    <UserCheck size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-black tracking-widest text-muted-foreground">Success Rate</p>
                    <p className="text-2xl font-black">94%</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute -bottom-10 -left-10 bg-card p-6 rounded-3xl shadow-xl border border-border/50 z-20 hidden xl:block"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                    <Activity size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-black tracking-widest text-muted-foreground">Active Members</p>
                    <p className="text-2xl font-black">1,240+</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Role Selection Section */}
      <section className="py-24 bg-secondary/20 relative">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-16">
          <div className="space-y-4">
            <h2 className="text-4xl font-black tracking-tight">{language === 'ar' ? 'اختر بوابة الدخول' : 'Choose Your Portal'}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {language === 'ar' ? 
                "تم تصميم النظام بثلاث واجهات مخصصة لتلبية احتياجات كل فرد في منظومة الخدمة." : 
                "The system is designed with three custom interfaces to meet the needs of everyone in the ministry."
              }
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <RoleCard 
              href="/admin/dashboard"
              icon={ShieldCheck}
              title={language === 'ar' ? 'بوابة المسؤول' : 'Admin Portal'}
              desc={language === 'ar' ? 'إدارة البيانات، توزيع المهام، وإصدار التقارير.' : 'Manage data, assign tasks, and generate reports.'}
              color="text-primary"
              bg="bg-primary/10"
              isRTL={isRTL}
            />
            <RoleCard 
              href="/priest/dashboard"
              icon={Users}
              title={language === 'ar' ? 'بوابة أب الكاهن' : 'Priest Portal'}
              desc={language === 'ar' ? 'متابعة الحالة الروحية، الملاحظات الهامة، ونظرة عامة.' : 'Follow spiritual status, urgent notes, and general overview.'}
              color="text-success"
              bg="bg-success/10"
              isRTL={isRTL}
            />
            <RoleCard 
              href="/servant/dashboard"
              icon={UserCheck}
              title={language === 'ar' ? 'بوابة الخادم' : 'Servant Portal'}
              desc={language === 'ar' ? 'تسجيل الافتقادات، متابعة التكليفات، وتلقي التنبيهات.' : 'Record follow-ups, track assignments, and receive alerts.'}
              color="text-blue-500"
              bg="bg-blue-500/10"
              isRTL={isRTL}
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
               <div className="space-y-4">
                  <h2 className="text-4xl font-black tracking-tight">
                    {language === 'ar' ? 'لماذا تختار نظامنا؟' : 'Why Choose Our System?'}
                  </h2>
                  <p className="text-muted-foreground">
                    نحن نجمع بين الروحانية والتكنولوجيا لخدمة الكنيسة بأفضل الطرق الممكنة.
                  </p>
               </div>

               <div className="grid gap-8">
                  <FeatureItem 
                    icon={Globe}
                    title={language === 'ar' ? 'ثنائي اللغة بالكامل' : 'Fully Bilingual'}
                    desc={language === 'ar' ? 'واجهة مستخدم تدعم العربية والإنجليزية بتبديل فوري.' : 'UI supports Arabic and English with instant switching.'}
                  />
                  <FeatureItem 
                    icon={Lock}
                    title={language === 'ar' ? 'أمان وخصوصية تامة' : 'Security & Privacy'}
                    desc={language === 'ar' ? 'بيانات شعب الكنيسة محمية بأعلى معايير الأمان.' : 'Church member data is protected with the highest security standards.'}
                  />
                  <FeatureItem 
                    icon={BarChart3}
                    title={language === 'ar' ? 'تحليلات ذكية' : 'Smart Analytics'}
                    desc={language === 'ar' ? 'تقارير بيانية تفصيلية لمساعدة الكاهن في اتخاذ القرار.' : 'Detailed graphical reports to help the priest make decisions.'}
                  />
                  <FeatureItem 
                    icon={Heart}
                    title={language === 'ar' ? 'تنبيهات المناسبات' : 'Event Alerts'}
                    desc={language === 'ar' ? 'تذكير مستمر بأعياد الميلاد، والزيارات المتأخرة.' : 'Continuous reminders for birthdays and overdue visits.'}
                  />
               </div>
            </div>

            <div className="relative">
               <div className="aspect-square rounded-[3rem] bg-secondary flex items-center justify-center p-12 overflow-hidden border border-border/50">
                  <div className="grid grid-cols-2 gap-6 w-full">
                     {[1,2,3,4].map(i => (
                       <div key={i} className="bg-card rounded-3xl p-6 shadow-xl border border-border/50 flex flex-col gap-3">
                          <div className="w-10 h-10 rounded-xl bg-primary/10" />
                          <div className="h-4 w-3/4 bg-muted rounded-full" />
                          <div className="h-4 w-1/2 bg-muted/50 rounded-full" />
                       </div>
                     ))}
                  </div>
                  {/* Decorative blur */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border/50">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
             <Activity size={20} className="text-primary" />
             <span className="font-black text-lg">{t('app.title')}</span>
          </div>
          <p className="text-sm text-muted-foreground font-medium">
             © {new Date().getFullYear()} Church System. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

function RoleCard({ href, icon: Icon, title, desc, color, bg, isRTL }: any) {
  return (
    <Link 
      href={href}
      className="group bg-card p-8 rounded-[2.5rem] border border-border/50 shadow-sm hover:shadow-2xl hover:border-primary/30 transition-all duration-500 flex flex-col items-center text-center space-y-6 hover:-translate-y-2"
    >
      <div className={cn("w-20 h-20 rounded-3xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110", bg, color)}>
        <Icon size={40} />
      </div>
      <div className="space-y-3">
        <h3 className="text-2xl font-black tracking-tight group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
      </div>
      <div className="pt-4 flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
        Enter Portal
        <ArrowRight size={14} className={isRTL ? "rotate-180" : ""} />
      </div>
    </Link>
  );
}

function FeatureItem({ icon: Icon, title, desc }: any) {
  return (
    <div className="flex gap-6 group">
      <div className="w-14 h-14 shrink-0 rounded-2xl bg-secondary flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 shadow-sm">
        <Icon size={24} />
      </div>
      <div className="space-y-1 pt-1">
        <h4 className="font-black text-lg tracking-tight">{title}</h4>
        <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
