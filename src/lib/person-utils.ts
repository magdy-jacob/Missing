import { Person, VisitStatus, ConfessionStatus, PersonStatus } from '@/types';

export function getVisitStatus(person: Person): VisitStatus {
  if (!person.lastFollowupDate) return 'never';
  
  const lastDate = new Date(person.lastFollowupDate);
  const now = new Date();
  const diffDays = Math.ceil(Math.abs(now.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
  
  if (diffDays <= 30) return 'visited';
  if (diffDays <= 60) return 'pending';
  return 'overdue';
}

export function getConfessionStatus(person: Person): ConfessionStatus {
  if (!person.lastConfessionDate) return 'not_confessing';
  
  const lastDate = new Date(person.lastConfessionDate);
  const now = new Date();
  const diffMonths = (now.getFullYear() - lastDate.getFullYear()) * 12 + (now.getMonth() - lastDate.getMonth());
  
  if (diffMonths <= 2) return 'regular';
  return 'irregular';
}

export function getPersonStatus(person: Person): PersonStatus {
  // Since the 'status' field was removed, we default to 'active'
  return 'active';
}
