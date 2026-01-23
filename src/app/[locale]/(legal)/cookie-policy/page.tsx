import LegalLayout from "@/components/legal/LegalLayout";
import { useTranslations } from "next-intl";

export default function CookiePolicyPage() {
  const t = useTranslations('Legal.cookies');

  return (
    <LegalLayout title={t('title')} lastUpdated="22.01.2026">
      <section>
        <p>{t('content')}</p>
        
        <div className="mt-8">
          <h3 className="text-xl font-bold mb-4">{t('techTitle')}</h3>
          <ul className="list-disc pl-5 space-y-4">
            <li>
              <strong>{t('localStorageTitle')}</strong> {t('localStorageContent')}
            </li>
            <li>
              <strong>{t('techIdTitle')}</strong> {t('techIdContent')}
            </li>
          </ul>
        </div>
      </section>
    </LegalLayout>
  );
}