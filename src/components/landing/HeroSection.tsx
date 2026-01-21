"use client";

import { motion } from "framer-motion";
import { Shield, Scan } from "lucide-react";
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

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6">
              <div>
                <div className="text-3xl md:text-4xl font-bold text-gluten-free-green">{t('stats.productCount')}</div>
                <div className="text-sm text-gray-600 mt-1">{t('stats.products')}</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-gluten-free-green">10k+</div>
                <div className="text-sm text-gray-600 mt-1">{t('stats.users')}</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-gluten-free-green">4.8★</div>
                <div className="text-sm text-gray-600 mt-1">{t('stats.rating')}</div>
              </div>
            </div>
          </motion.div>

          {/* Right Content - App Preview */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
              <div className="relative bg-gray-900 rounded-[3rem] p-3 shadow-2xl border-4 border-gray-800">
                <div className="bg-white rounded-[2.5rem] overflow-hidden">
                  <div className="bg-white px-6 pt-3 pb-2 flex justify-between items-center text-xs font-bold">
                    <span>9:41</span>
                    <div className="w-12 h-4 bg-black rounded-full"></div>
                  </div>

                  {/* App Content Preview */}
                  <div className="bg-gray-50 px-6 py-8 min-h-[500px]">
                    <div className="text-center mb-6">
                      <div className="w-16 h-16 bg-gradient-to-br from-gluten-free-green to-safe-green rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                        <span className="text-3xl">🌾</span>
                      </div>
                      <h2 className="text-2xl font-bold text-gray-900 uppercase tracking-tighter">Puro</h2>
                      <p className="text-sm text-safe-green mt-1 font-medium">✓ {t('appPreview.safeStatus')}</p>
                    </div>

                    <div className="w-full py-6 bg-gradient-to-r from-gluten-free-green to-safe-green text-white rounded-2xl shadow-lg mb-6 flex items-center justify-center space-x-3">
                      <Scan size={28} />
                      <span className="text-xl font-semibold">{t('appPreview.scanButton')}</span>
                    </div>

                    <div className="bg-white rounded-xl p-4 shadow-sm mb-4">
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-muted text-safe-green rounded-full text-xs font-bold">🌾 GLUTEN-FREE</span>
                        <span className="px-3 py-1 bg-gray-100 text-gray-400 rounded-full text-xs font-bold">VEGAN</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Icons */}
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }} className="absolute -right-4 top-20 bg-white p-3 rounded-xl shadow-lg text-2xl">✓</motion.div>
              <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2.5, repeat: Infinity }} className="absolute -left-4 bottom-32 bg-white p-3 rounded-xl shadow-lg text-2xl">🌱</motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}