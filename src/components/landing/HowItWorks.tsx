"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

export default function HowItWorks() {
  const t = useTranslations('HowItWorks');

  // Görsel yapılandırmalar burada kalıyor, içerik id üzerinden JSON'dan çekiliyor
  const steps = [
    {
      id: "step1",
      number: "1",
      gradient: "from-gluten-free-green to-safe-green",
      lineGradient: "from-gluten-free-green to-transparent",
    },
    {
      id: "step2",
      number: "2",
      gradient: "from-[#FFC107] to-[#FFA000]",
      lineGradient: "from-[#FFC107] to-transparent",
    },
    {
      id: "step3",
      number: "3",
      gradient: "from-safe-green to-[#43A047]",
    },
  ];

  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-gradient-to-b from-white to-[#F1F8E9] px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
          >
            {t('title')}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto"
          >
            {t('subtitle')}
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12 relative">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative text-center z-10"
            >
              {/* Adım Numarası */}
              <div className={`w-20 h-20 bg-gradient-to-br ${step.gradient} rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                <span className="text-3xl font-bold text-white">{step.number}</span>
              </div>
              
              {/* Dinamik Başlık ve Açıklama */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {t(`steps.${step.id}_title`)}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t(`steps.${step.id}_desc`)}
              </p>

              {/* Bağlantı Çizgisi */}
              {index < steps.length - 1 && (
                <div 
                  className={`hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-gradient-to-r ${step.lineGradient} -z-10`}
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}