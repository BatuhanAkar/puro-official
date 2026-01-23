import LegalLayout from "@/components/legal/LegalLayout";
import { useTranslations } from "next-intl";

export default function CookiePolicyPage() {
  const t = useTranslations('Legal.cookies');

  return (
    <LegalLayout title={t('title')} lastUpdated="22.01.2026">
      <section>
        <p>{t('content')}</p>
        
        {/* Avukat notu: Buraya sabit bir madde ekliyorum çünkü bu teknik bir zorunluluk */}
        <div className="mt-8">
          <h3>Hangi Teknolojileri Kullanıyoruz?</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Yerel Depolama (Local Storage):</strong> Beslenme tercihlerinizin ve filtrelerinizin cihazınızda saklanması için.</li>
            <li><strong>Teknik Tanımlayıcılar:</strong> Güvenli giriş (Auth) oturumunuzun yönetilmesi için.</li>
          </ul>
        </div>
      </section>
    </LegalLayout>
  );
}