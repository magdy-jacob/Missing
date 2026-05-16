'use client';

import React from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { useLanguage } from '@/hooks/useLanguage';

// --- Colors based on Design System ---
const COLORS = {
  gold: '#C9A84C',
  purple: '#4A235A',
  crimson: '#8B1A1A',
  success: '#2D7A4F',
  warning: '#C47C1A',
  danger: '#A01E1E',
  blue: '#3B82F6',
};

// --- Section 1: Monthly Overview Line Chart ---
export function MonthlyOverviewChart() {
  const { language } = useLanguage();
  const data = [
    { day: '1', visits: 10, calls: 25, messages: 40 },
    { day: '5', visits: 15, calls: 30, messages: 55 },
    { day: '10', visits: 8, calls: 20, messages: 35 },
    { day: '15', visits: 22, calls: 45, messages: 70 },
    { day: '20', visits: 18, calls: 35, messages: 60 },
    { day: '25', visits: 25, calls: 50, messages: 85 },
    { day: '30', visits: 30, calls: 55, messages: 90 },
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
        <XAxis dataKey="day" stroke="currentColor" fontSize={10} opacity={0.5} />
        <YAxis stroke="currentColor" fontSize={10} opacity={0.5} />
        <Tooltip 
          contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', borderRadius: '12px' }}
          itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
        />
        <Legend />
        <Line type="monotone" dataKey="visits" name={language === 'ar' ? 'زيارات' : 'Visits'} stroke={COLORS.gold} strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
        <Line type="monotone" dataKey="calls" name={language === 'ar' ? 'مكالمات' : 'Calls'} stroke={COLORS.blue} strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
        <Line type="monotone" dataKey="messages" name={language === 'ar' ? 'رسائل' : 'Messages'} stroke={COLORS.purple} strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}

// --- Section 2: Servant Comparison Bar Chart ---
export function ServantComparisonChart() {
  const { language } = useLanguage();
  const data = [
    { name: language === 'ar' ? 'مينا' : 'Mina', rate: 85 },
    { name: language === 'ar' ? 'بيتر' : 'Peter', rate: 75 },
    { name: language === 'ar' ? 'مريم' : 'Mary', rate: 45 },
    { name: language === 'ar' ? 'فيليب' : 'Philip', rate: 92 },
    { name: language === 'ar' ? 'جورج' : 'George', rate: 60 },
  ].sort((a, b) => b.rate - a.rate);

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, bottom: 5, left: 20 }}>
        <CartesianGrid strokeDasharray="3 3" horizontal={false} opacity={0.1} />
        <XAxis type="number" domain={[0, 100]} hide />
        <YAxis type="category" dataKey="name" stroke="currentColor" fontSize={12} width={60} />
        <Tooltip 
          cursor={{ fill: 'rgba(0,0,0,0.05)' }}
          contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', borderRadius: '12px' }}
        />
        <Bar dataKey="rate" radius={[0, 8, 8, 0]} barSize={20}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.rate > 70 ? COLORS.success : entry.rate > 30 ? COLORS.warning : COLORS.danger} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

// --- Section 3: Demographics Charts ---
export function AgeDistributionChart() {
  const { language } = useLanguage();
  const data = [
    { range: '0-12', count: 120 },
    { range: '13-18', count: 85 },
    { range: '19-30', count: 210 },
    { range: '31-45', count: 150 },
    { range: '46-60', count: 95 },
    { range: '60+', count: 60 },
  ];

  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
        <XAxis dataKey="range" stroke="currentColor" fontSize={10} opacity={0.5} />
        <YAxis stroke="currentColor" fontSize={10} opacity={0.5} />
        <Tooltip contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', borderRadius: '12px' }} />
        <Bar dataKey="count" fill={COLORS.gold} radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function GenderDistributionChart() {
  const { language } = useLanguage();
  const data = [
    { name: language === 'ar' ? 'ذكر' : 'Male', value: 580, color: COLORS.purple },
    { name: language === 'ar' ? 'أنثى' : 'Female', value: 660, color: COLORS.crimson },
  ];

  return (
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={80}
          paddingAngle={5}
          dataKey="value"
          animationBegin={0}
          animationDuration={1500}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', borderRadius: '12px' }} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}

// --- Section 4: Contact Type Breakdown Pie Chart ---
export function ContactTypeChart() {
  const { language } = useLanguage();
  const data = [
    { name: language === 'ar' ? 'زيارات' : 'Visits', value: 156, color: COLORS.gold },
    { name: language === 'ar' ? 'مكالمات' : 'Calls', value: 845, color: COLORS.blue },
    { name: language === 'ar' ? 'رسائل' : 'Messages', value: 2100, color: COLORS.purple },
  ];

  return (
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
          label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
          fontSize={10}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', borderRadius: '12px' }} />
      </PieChart>
    </ResponsiveContainer>
  );
}

// --- Section 5: Confession Status Bar Chart ---
export function ConfessionStatusBarChart() {
  const { language } = useLanguage();
  const data = [
    { status: language === 'ar' ? '< 30 يوم' : '< 30 Days', count: 450, color: COLORS.success },
    { status: language === 'ar' ? '30-90 يوم' : '30-90 Days', count: 320, color: COLORS.warning },
    { status: language === 'ar' ? '90+ يوم' : '90+ Days', count: 280, color: COLORS.danger },
    { status: language === 'ar' ? 'غير معروف' : 'Unknown', count: 190, color: '#94a3b8' },
  ];

  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
        <XAxis dataKey="status" stroke="currentColor" fontSize={10} opacity={0.5} />
        <YAxis stroke="currentColor" fontSize={10} opacity={0.5} />
        <Tooltip contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', borderRadius: '12px' }} />
        <Bar dataKey="count" radius={[4, 4, 0, 0]}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
