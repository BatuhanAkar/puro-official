"use client";

import { motion } from "framer-motion";
import { Star, Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

export default function TestimonialForm() {
  const t = useTranslations('Testimonials.form'); // JSON'a form anahtarı eklemeyi unutma hacı
  const [rating, setRating] = useState(5);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mt-12 max-w-2xl mx-auto"
    >
      <div className="bg-gradient-to-br from-white to-[#F5F8FA] p-8 md:p-10 rounded-3xl shadow-2xl border-2 border-dashed border-gluten-free-green/30 relative overflow-hidden">
        {/* Dekoratif Arkaplan Işığı */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-gluten-free-green/5 rounded-full blur-3xl" />
        
        <div className="relative z-10">
          <h3 className="text-2xl font-bold text-gray-900 mb-2 text-center">
            {t('title')}
          </h3>
          <p className="text-gray-600 text-center mb-8">
            {t('subtitle')}
          </p>

          <form className="space-y-6">
            {/* Puanlama (Yıldızlar) */}
            <div className="flex justify-center space-x-2 mb-8">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="transition-transform hover:scale-125 focus:outline-none"
                >
                  <Star
                    className={`w-8 h-8 ${
                      star <= rating ? "fill-[#FFC107] text-[#FFC107]" : "text-gray-300"
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {/* İsim */}
              <input
                type="text"
                placeholder={t('placeholderName')}
                className="w-full px-5 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-gluten-free-green focus:border-transparent outline-none transition-all shadow-sm"
              />
              {/* Rol/Unvan */}
              <input
                type="text"
                placeholder={t('placeholderRole')}
                className="w-full px-5 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-gluten-free-green focus:border-transparent outline-none transition-all shadow-sm"
              />
            </div>

            {/* Yorum Alanı */}
            <textarea
              rows={4}
              placeholder={t('placeholderText')}
              className="w-full px-5 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-gluten-free-green focus:border-transparent outline-none transition-all shadow-sm resize-none"
            />

            {/* Gönder Butonu */}
            <button
              type="button"
              className="w-full py-4 bg-gradient-to-r from-gluten-free-green to-gluten-free-green-dark text-white rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center space-x-2"
            >
              <span>{t('submit')}</span>
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
}