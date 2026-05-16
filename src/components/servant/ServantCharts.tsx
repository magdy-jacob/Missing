'use client';

import React, { useEffect, useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  Legend
} from 'recharts';
import { useLanguage } from '@/hooks/useLanguage';
import { getAgeDistribution, getGenderDistribution, CURRENT_SERVANT_ID } from '@/lib/mock-data';

export function ServantCharts() {
  const { t, language } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="h-[400px] w-full bg-muted/20 animate-pulse rounded-[2rem]" />;

  const ageData = getAgeDistribution(CURRENT_SERVANT_ID);
  const genderData = getGenderDistribution(CURRENT_SERVANT_ID);

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Age Distribution */}
      <div className="bg-card border border-border/50 rounded-[2.5rem] p-8 shadow-sm group hover:shadow-xl hover:shadow-primary/5 transition-all duration-500">
        <h3 className="text-xl font-black text-foreground mb-8 flex items-center gap-3">
          <div className="w-2 h-8 bg-gold rounded-full" />
          {t('servant.dashboard.age_distribution')}
        </h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={ageData} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--gold-light)" stopOpacity={1} />
                  <stop offset="100%" stopColor="var(--gold)" stopOpacity={0.8} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.4} />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12, fontWeight: 700 }}
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12, fontWeight: 700 }}
              />
              <Tooltip 
                cursor={{ fill: 'hsl(var(--primary)/0.1)', radius: 8 }}
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))', 
                  backdropFilter: 'blur(12px)',
                  borderColor: 'hsl(var(--border))',
                  borderRadius: '1.25rem',
                  boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.2)',
                  borderWidth: '1.5px',
                  fontWeight: 800
                }}
                itemStyle={{ color: 'var(--gold)' }}
              />
              <Bar 
                dataKey="value" 
                fill="url(#barGradient)" 
                radius={[12, 12, 4, 4]} 
                barSize={45}
                animationDuration={1500}
                animationEasing="ease-in-out"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Gender Distribution */}
      <div className="bg-card border border-border/50 rounded-[2.5rem] p-8 shadow-sm group hover:shadow-xl hover:shadow-primary/5 transition-all duration-500">
        <h3 className="text-xl font-black text-foreground mb-8 flex items-center gap-3">
          <div className="w-2 h-8 bg-purple rounded-full" />
          {t('servant.dashboard.gender_distribution')}
        </h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <defs>
                <linearGradient id="maleGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6B3480" />
                  <stop offset="100%" stopColor="#4A235A" />
                </linearGradient>
                <linearGradient id="femaleGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#B52222" />
                  <stop offset="100%" stopColor="#8B1A1A" />
                </linearGradient>
              </defs>
              <Pie
                data={genderData}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={105}
                paddingAngle={10}
                dataKey="value"
                animationDuration={1500}
                stroke="none"
              >
                {genderData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.name === 'Male' ? 'url(#maleGradient)' : 'url(#femaleGradient)'} 
                    className="hover:opacity-80 transition-opacity cursor-pointer outline-none"
                  />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))', 
                  backdropFilter: 'blur(12px)',
                  borderColor: 'hsl(var(--border))',
                  borderRadius: '1.25rem',
                  boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.2)',
                  borderWidth: '1.5px',
                  fontWeight: 800
                }}
              />
              <Legend 
                verticalAlign="bottom" 
                align="center"
                iconType="circle"
                iconSize={10}
                formatter={(value, entry: any) => (
                  <span className="text-sm font-black text-muted-foreground ml-3 mr-3 hover:text-foreground transition-colors uppercase tracking-widest">
                    {language === 'ar' ? entry.payload.nameAr : value}
                  </span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
