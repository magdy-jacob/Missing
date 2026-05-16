'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/hooks/useLanguage';

interface WhatsAppButtonProps {
  phone: string;
  className?: string;
  showText?: boolean;
}

export function WhatsAppButton({ phone, className, showText = false }: WhatsAppButtonProps) {
  const { language } = useLanguage();
  
  // Format phone number: remove any non-digit characters
  const cleanPhone = phone.replace(/\D/g, '');
  
  // Prepend +20 if it's a 10 or 11 digit Egyptian number starting with 01... or 1...
  let formattedPhone = cleanPhone;
  
  // Handling Egyptian numbers
  if (cleanPhone.length === 11 && cleanPhone.startsWith('01')) {
    // Standard mobile number: 01xxxxxxxxx -> 201xxxxxxxxx
    formattedPhone = '2' + cleanPhone;
  } else if (cleanPhone.length === 10 && cleanPhone.startsWith('1')) {
    // Mobile number without leading 0: 1xxxxxxxxx -> 201xxxxxxxxx
    formattedPhone = '20' + cleanPhone;
  } else if (cleanPhone.length === 11 && cleanPhone.startsWith('20')) {
    // Already has 20 but might be missing +
    formattedPhone = cleanPhone;
  } else if (cleanPhone.length > 0 && !cleanPhone.startsWith('2')) {
    // Fallback: if it's a local number starting with 0, remove 0 and add 20
    formattedPhone = '20' + (cleanPhone.startsWith('0') ? cleanPhone.slice(1) : cleanPhone);
  }

  const whatsappUrl = `https://wa.me/${formattedPhone}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className={cn(
        "flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all font-bold text-[10px] uppercase tracking-wider border border-[#25D366]/20 shadow-sm",
        className
      )}
      title="WhatsApp"
    >
      <MessageCircle size={14} fill="currentColor" fillOpacity={0.2} />
      {showText && (language === 'ar' ? 'واتساب' : 'WhatsApp')}
    </a>
  );
}
