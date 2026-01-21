"use client";

import { motion } from "framer-motion";
import { Apple, Smartphone, ChevronRight } from "lucide-react";
import { LaunchButton } from "./LandingPageClient";
import { useTranslations } from "next-intl";

export default function DownloadSection() {
  const t = useTranslations('Download');

  return (
    <section id="download" className="py-16 md:py-24 bg-gradient-to-br from-gluten-free-green to-gluten-free-green-dark px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Background Pattern - Hareketli İkonlar */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <motion.div animate={{ y: [0, 20, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute top-10 left-10 text-6xl">🌾</motion.div>
        <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute top-32 right-20 text-6xl">✓</motion.div>
        <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 6, repeat: Infinity }} className="absolute bottom-20 left-32 text-6xl">🌱</motion.div>
        <motion.div animate={{ x: [0, 20, 0] }} transition={{ duration: 3, repeat: Infinity }} className="absolute bottom-32 right-10 text-6xl">💚</motion.div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            {t('title')}
          </h2>
          
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            {/* JSON'daki "Puro" kısmını bold yapmak için rich text desteği kullanıyoruz */}
            {t.rich('subtitle', {
              strong: (chunks) => <strong className="text-white">{chunks}</strong>
            })}
          </p>

          {/* App Store / Play Store Butonları */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="group flex items-center justify-center space-x-3 px-8 py-4 bg-white text-gray-900 rounded-2xl hover:shadow-2xl hover:scale-105 transition-all font-semibold">
              <Apple size={28} />
              <div className="text-left">
                <div className="text-xs text-gray-500">Download on the</div>
                <div className="text-lg font-bold">App Store</div>
              </div>
            </button>

            <button className="group flex items-center justify-center space-x-3 px-8 py-4 bg-white text-gray-900 rounded-2xl hover:shadow-2xl hover:scale-105 transition-all font-semibold">
              <Smartphone size={28} />
              <div className="text-left">
                <div className="text-xs text-gray-500">Get it on</div>
                <div className="text-lg font-bold">Google Play</div>
              </div>
            </button>
          </div>

          {/* Web Sürümü Butonu 
          <LaunchButton 
            className="inline-flex items-center px-8 py-4 bg-white/20 backdrop-blur-sm border-2 border-white text-white rounded-full hover:bg-white hover:text-gluten-free-green-dark transition-all font-semibold text-lg"
            text={t('webVersion')}
          
          >
            <ChevronRight className="ml-2" size={20} />
          </LaunchButton>*/}
        </motion.div>
      </div>
    </section>
  );
}