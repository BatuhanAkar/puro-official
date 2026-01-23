import LegalLayout from "@/components/legal/LegalLayout";
import { useTranslations } from "next-intl";

export default function PrivacyPolicyPage() {
  const t = useTranslations('Legal.privacy');

  return (
    <LegalLayout title={t('title')} lastUpdated={t('lastUpdated')}>
      <section>
        {/* Giriş Metni */}
        <p>{t('intro')}</p>
        
        {/* 1. Cihaz Üzerinde Tutulan Veriler */}
        <h2>{t('sections.localData.title')}</h2>
        <p>{t('sections.localData.content')}</p>

        <hr />

        {/* 2. İşlenen Veriler ve Amaçları */}
        <h2>{t('sections.processedData.title')}</h2>
        <p>{t('sections.processedData.content')}</p>
        
        <ul>
          {/* JSON'daki array yapısını map ile dönüyoruz hacı */}
          {[0, 1, 2].map((index) => (
            <li key={index}>{t(`sections.processedData.items.${index}`)}</li>
          ))}
        </ul>

        <hr />

        {/* 3. Altyapı ve Veri Saklama */}
        <h2>{t('sections.thirdParty.title')}</h2>
        <p>{t('sections.thirdParty.content')}</p>
      </section>
    </LegalLayout>
  );
}