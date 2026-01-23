"use client";

import Image from 'next/image';
import { motion } from "framer-motion";
import { Shield, Scan, Leaf, ScanBarcode, Settings } from "lucide-react";
import { LaunchButton, ScrollLink } from "./LandingPageClient";
import { useTranslations } from "next-intl";

export default function HeroSection() {
  const t = useTranslations('Hero');
  const navT = useTranslations('Nav');

  return (
    <section id="hero" className="pt-24 md:pt-32 pb-16 md:pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >

            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-muted rounded-full mb-6">
              <Shield className="w-4 h-4 text-safe-green" />
              <span className="text-sm font-semibold text-safe-green">{t('badge')}</span>
            </div>

            <motion.span
              className="block text-gluten-free-green font-bold tracking-[0.3em] mb-3 text-sm uppercase italic"
            >
              {t('motto')}
            </motion.span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              {t('title')}
              <br />
              <span className="bg-gradient-to-r from-gluten-free-green to-safe-green text-transparent bg-clip-text">
                {t('titleAccent')}
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
              {t('description')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <LaunchButton
                text={t('tryNow')}
                className="group px-8 py-4 bg-gradient-to-r from-gluten-free-green to-safe-green text-white rounded-full hover:shadow-2xl hover:scale-105 transition-all font-semibold text-lg flex items-center justify-center"
              />

              <ScrollLink
                id="download"
                className="px-8 py-4 bg-white border-2 border-gluten-free-green text-gluten-free-green rounded-full hover:bg-muted transition-all font-semibold text-lg text-center"
              >
                {t('downloadApp')}
              </ScrollLink>
            </div>

            {/* Stats - Dolgun ve Güven Verici Yapı */}
            <div className="mt-12 flex flex-col sm:flex-row items-center gap-4 py-4 border-y border-gray-100">
              <div className="flex -space-x-2">
                {/* Küçük kullanıcı ikonları veya minik ürün görselleri gibi bir görsel derinlik (isteğe bağlı) */}
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-safe-green/20 to-safe-green/40" />
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-white bg-safe-green flex items-center justify-center text-white text-xs font-bold">
                  +
                </div>
              </div>

              <div className="text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <span className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
                    {t('stats.productCount')}
                  </span>
                  <span className="text-gluten-free-green font-bold text-lg leading-none">
                    {t('stats.plus')}
                  </span>
                </div>
                <p className="text-sm md:text-base text-gray-600 font-medium">
                  {t('stats.description')}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Content - App Preview (Dashboard Design) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative mx-auto w-full max-w-[320px] lg:max-w-[360px]">
              {/* Telefon Kasası */}
              <div className="relative bg-gray-900 rounded-[3.5rem] p-3 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border-[6px] border-gray-800">
                {/* Ekran */}
                <div className="bg-white rounded-[2.8rem] overflow-hidden border border-gray-100 flex flex-col h-[650px]">

                  {/* iOS StatusBar Simülasyonu */}
                  <div className="bg-[#F5F5F5] px-8 pt-6 pb-2 flex justify-between items-center">
                    <span className="text-xs font-bold text-gray-900">9:41</span>
                    <div className="w-16 h-5 bg-black rounded-full relative">
                      <div className="absolute right-2 top-1.5 w-1 h-1 bg-white/20 rounded-full"></div>
                    </div>
                    <div className="flex gap-1">
                      <div className="w-3 h-3 bg-gray-900 rounded-full scale-50"></div>
                    </div>
                  </div>

                  {/* APP DASHBOARD CONTENT */}
                  <div className="flex-1 flex flex-col bg-gradient-to-b from-[#F5F5F5] to-white overflow-hidden">

                    {/* Header Part */}
                    <div className="px-6 py-4 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center p-1 border border-gray-100">
                          <Image src="/apple-touch-icon.png" alt="Logo" width={32} height={32} />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-lg font-black text-gray-900 leading-none italic uppercase tracking-tighter">PURO</span>
                          <div className="flex items-center">
                            <span className="text-[7px] font-black text-gray-400 tracking-widest uppercase">PURE</span>
                            <span className="text-[7px] font-black text-safe-green tracking-widest uppercase">ONLY</span>
                          </div>
                        </div>
                      </div>
                      <div className="p-2 rounded-lg bg-white border border-gray-200 shadow-sm text-gray-400">
                        <Settings size={14} />
                      </div>
                    </div>

                    {/* Active Filters (Pills) */}
                    <div className="px-6 flex gap-1.5 overflow-hidden">
                      <div className="px-2.5 py-1 rounded-full bg-green-50 border border-safe-green/20 flex items-center gap-1">
                        <span className="text-[10px]">🌾</span>
                        <span className="text-[9px] font-bold text-safe-green-dark uppercase">Gluten</span>
                      </div>
                      <div className="px-2.5 py-1 rounded-full bg-green-50 border border-safe-green/20 flex items-center gap-1">
                        <span className="text-[10px]">🌱</span>
                        <span className="text-[9px] font-bold text-safe-green-dark uppercase">Vegan</span>
                      </div>
                    </div>

                    {/* Action Area */}
                    <div className="flex-1 flex flex-col items-center justify-center px-6">
                      <div className="text-center mb-6">
                        <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
                          <Leaf className="w-6 h-6 text-safe-green" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 italic">{t('appPreview.safeTitle')}</h3>
                        <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mt-1">
                          {t('appPreview.scanningFor')}
                        </p>
                      </div>

                      {/* Scan Button (Mevcut App Animasyonuyla) */}
                      <div className="w-44 h-44 rounded-[2.5rem] bg-gradient-to-br from-gluten-free-green to-safe-green shadow-xl flex flex-col items-center justify-center gap-3 relative overflow-hidden group">
                        <ScanBarcode className="w-12 h-12 text-white" strokeWidth={1.5} />
                        <span className="text-[9px] font-black text-white tracking-[0.2em] uppercase">
                          {t('appPreview.scanButton')}
                        </span>
                      </div>
                    </div>

                    {/* Recent Scans (Preview) */}
                    <div className="px-6 pb-8">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[9px] font-black text-black uppercase tracking-widest">{t('appPreview.recent')}</span>
                      </div>
                      <div className="space-y-2 opacity-60">
                        {[1, 2].map((i) => (
                          <div key={i} className="flex items-center gap-3 p-2.5 bg-white rounded-xl border border-gray-100 shadow-sm">
                            <div className="w-2 h-2 rounded-full bg-safe-green" />
                            <div className="flex-1 h-2 bg-gray-100 rounded-full" />
                            <div className="w-10 h-4 bg-green-50 rounded-md" />
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              </div>

              {/* Floating Elements (Daha sade) */}
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }} className="absolute -right-6 top-1/4 bg-white p-4 rounded-2xl shadow-xl border border-gray-50 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center text-safe-green font-bold text-xl">✓</div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">Status</span>
                  <span className="text-xs font-bold text-gray-900 uppercase">Pure & Safe</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}