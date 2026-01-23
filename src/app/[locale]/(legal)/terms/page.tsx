import LegalLayout from "@/components/legal/LegalLayout";
import { useTranslations } from "next-intl";

export default function TermsOfServicePage() {
  const t = useTranslations('Legal.terms');

  return (
    <LegalLayout title={t('title')} lastUpdated={t('lastUpdated')}>
      <section>
        {/* Önemli Tıbbi Uyarı / Disclaimer */}
        <div className="bg-amber-50 border-l-4 border-amber-400 p-4 my-6">
          <h2 className="text-amber-800 mt-0">{t('disclaimer.title')}</h2>
          <p className="text-amber-700 mb-0">{t('disclaimer.content')}</p>
        </div>

        {/* Kullanım Koşulları */}
        <h2>{t('usage.title')}</h2>
        <p>{t('usage.content')}</p>
      </section>
    </LegalLayout>
  );
}