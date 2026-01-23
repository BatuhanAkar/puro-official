// src/app/[locale]/layout.tsx
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server'; // getTranslations ekledik
import { routing } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import "./globals.css";

// DİNAMİK METADATA FONKSİYONU
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });

  return {
    title: t('title'),
    description: t('description'),
    manifest: '/manifest.json',
    icons: {
      icon: [
        { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
        { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
        { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      ],
      apple: [
        { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
        { url: '/apple-touch-icon-precomposed.png', rel: 'apple-touch-icon-precomposed' },
      ],
      other: [
        { rel: 'icon', url: '/android-icon-192x192.png', sizes: '192x192' },
      ],
    },
    other: {
      'msapplication-TileColor': '#8BC34A',
      'msapplication-TileImage': '/ms-icon-144x144.png',
      'msapplication-config': '/browserconfig.xml',
      'theme-color': '#ffffff',
    },
  };
}

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) notFound();

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}