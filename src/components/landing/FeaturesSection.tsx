"use client";

import { motion } from "framer-motion";
import { Scan, Shield, Heart, Users, Smartphone, Check } from "lucide-react";
import { useTranslations } from "next-intl";

export default function FeaturesSection() {
  const t = useTranslations('Features');

  // İkonlar ve görsel stiller kod içinde kalmalı, metinler JSON'dan gelmeli
  const featureConfigs = [
    { id: "scan", icon: Scan, gradient: "from-gluten-free-green to-safe-green", bg: "from-[#F1F8E9] to-white", border: "border-[#E0F2F1]" },
    { id: "alerts", icon: Shield, gradient: "from-[#FFC107] to-[#FFA000]", bg: "from-[#FFF9E6] to-white", border: "border-[#FFF4CC]" },
    { id: "filters", icon: Heart, gradient: "from-[#EF5350] to-[#E53935]", bg: "from-[#FFF0F0] to-white", border: "border-[#FFEBEE]" },
    { id: "history", icon: Users, gradient: "from-[#66BB6A] to-[#43A047]", bg: "from-[#E8F5E9] to-white", border: "border-[#C8E6C9]" },
    { id: "offline", icon: Smartphone, gradient: "from-[#42A5F5] to-[#1E88E5]", bg: "from-[#E3F2FD] to-white", border: "border-[#BBDEFB]" },
    { id: "ingredients", icon: Check, gradient: "from-[#AB47BC] to-[#8E24AA]", bg: "from-[#F3E5F5] to-white", border: "border-[#E1BEE7]" },
  ];

  return (
    <section id="features" className="py-16 md:py-24 bg-white px-4 sm:px-6 lg:px-8">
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featureConfigs.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group p-8 bg-gradient-to-br ${feature.bg} rounded-2xl hover:shadow-xl transition-all cursor-pointer border ${feature.border}`}
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                <feature.icon className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {/* JSON'dan items.scan.title gibi dinamik anahtarla çekiyoruz */}
                {t(`items.${feature.id}_title`)}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t(`items.${feature.id}_desc`)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}