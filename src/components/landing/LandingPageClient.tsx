"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, ChevronRight } from 'lucide-react';
import { useTranslations, useLocale } from 'next-intl';

// Sayfa içi yumuşak kaydırma bileşeni
export function ScrollLink({ id, children, className }: { id: string, children: React.ReactNode, className?: string }) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <a href={`#${id}`} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}

// Mobil Menü Konteynırı
export function MobileMenu({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-foreground focus:outline-none">
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>
      
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }} 
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-16 left-0 right-0 bg-white border-b border-gray-100 p-6 flex flex-col gap-4 md:hidden z-50 shadow-2xl"
          onClick={closeMenu} 
        >
          {children}
        </motion.div>
      )}
    </>
  );
}

// Giriş Animasyonu
export function FadeIn({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      {children}
    </motion.div>
  );
}

// Yerelleştirilmiş Yönlendirme Butonu
export function LaunchButton({ className, text }: { className?: string; text?: string }) {
  const locale = useLocale(); // Aktif dili al (tr, en, fr, de)
  const t = useTranslations('Nav');

  const handleLaunch = () => {
    // Uygulama URL'sini dile göre özelleştirebilirsin (opsiyonel)
    // Örn: https://app.puro.com/tr
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL
    window.location.href = `${baseUrl}/${locale}/`;
  };

  return (
    <button 
      onClick={handleLaunch}
      className={className}
    >
      {/* Eğer dışarıdan text gelirse onu kullan, gelmezse Nav.launchApp çevirisini kullan */}
      {text || t('launchApp')} 
      <ChevronRight className="ml-2 inline w-5 h-5 group-hover:translate-x-1 transition-transform" />
    </button>
  );
}