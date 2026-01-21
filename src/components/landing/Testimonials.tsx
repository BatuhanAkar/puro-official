"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useTranslations } from "next-intl";

export default function Testimonials() {
  const t = useTranslations('Testimonials');

  // Görsel yapılandırmalar burada, metinler id üzerinden JSON'dan
  const reviewConfigs = [
    {
      id: "sarah",
      initial: "S",
      gradient: "from-gluten-free-green to-safe-green",
      bg: "from-[#F1F8E9] to-white",
    },
    {
      id: "michael",
      initial: "M",
      gradient: "from-[#FFC107] to-[#FFA000]",
      bg: "from-[#FFF9E6] to-white",
    },
    {
      id: "emma",
      initial: "E",
      gradient: "from-[#66BB6A] to-[#43A047]",
      bg: "from-[#E8F5E9] to-white",
    },
  ];

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-white px-4 sm:px-6 lg:px-8">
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

        <div className="grid md:grid-cols-3 gap-8">
          {reviewConfigs.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`bg-gradient-to-br ${review.bg} p-8 rounded-2xl shadow-lg border border-gray-50`}
            >
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#FFC107] text-[#FFC107]" />
                ))}
              </div>
              
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{t(`reviews.${review.id}.text`)}"
              </p>
              
              <div className="flex items-center">
                <div className={`w-12 h-12 bg-gradient-to-br ${review.gradient} rounded-full flex items-center justify-center text-white font-bold text-lg shadow-inner`}>
                  {review.initial}
                </div>
                <div className="ml-3">
                  <div className="font-semibold text-gray-900">
                    {t(`reviews.${review.id}.name`)}
                  </div>
                  <div className="text-sm text-gray-600">
                    {t(`reviews.${review.id}.role`)}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}