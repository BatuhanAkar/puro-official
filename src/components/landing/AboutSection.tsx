"use client";

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

export default function AboutSection() {
  const t = useTranslations('About');

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-white to-emerald-50/40 relative overflow-hidden">
      {/* Arka plan dekorasyonu */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-safe-green/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-[2.5rem] p-8 md:p-16 shadow-sm border border-emerald-100/50">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Sol Taraf: Marka Kimliği */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative text-center lg:text-left"
            >
              <span className="text-gluten-free-green font-bold tracking-[0.3em] uppercase text-sm mb-4 block">
                Pure Only
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight mb-6">
                {t('title')}
              </h2>
              <div className="h-2 w-24 bg-gradient-to-r from-gluten-free-green to-safe-green rounded-full mx-auto lg:mx-0" />
            </motion.div>

            {/* Sağ Taraf: Hikaye ve Vizyon */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              <p className="text-xl text-gray-600 leading-relaxed font-light italic">
                "{t('story')}"
              </p>
              
              <div className="pt-6 border-t border-emerald-100">
                <p className="text-lg text-gray-700 leading-relaxed">
                  {t('mission')}
                </p>
              </div>

              {/* Kelime Oyunu Vurgusu */}
              <div className="inline-flex items-center space-x-2 text-safe-green font-semibold">
                <span className="w-8 h-[2px] bg-safe-green"></span>
                <span className="tracking-widest uppercase text-xs">Pur-e O-nly Philosophy</span>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}