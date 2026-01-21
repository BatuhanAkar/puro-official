// src/app/[locale]/layout.tsx
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import "./globals.css"; // Yoluna dikkat!

export const metadata = {
  // ... diğer metadata (title, description vb.)
  icons: {
    icon: [
      // Senin listedeki gerçek isimlere göre:
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: [
      // apple-icon yerine apple-touch-icon yaptık
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
      { url: '/apple-touch-icon-precomposed.png', rel: 'apple-touch-icon-precomposed' },
    ],
    other: [
      // Android için generator'ın verdiği büyük ikonlardan birini ekleyelim:
      { rel: 'icon', url: '/android-icon-192x192.png', sizes: '192x192' },
    ],
  },
  // Generator genelde "manifest.json" adıyla verir, public içinde adını kontrol et:
  manifest: '/manifest.json',
  other: {
    'msapplication-TileColor': '#8BC34A',
    // Microsoft ikonunu da generator'ın ismine göre veriyoruz:
    'msapplication-TileImage': '/ms-icon-144x144.png',
    'msapplication-config': '/browserconfig.xml',
    'theme-color': '#ffffff',
  },
};

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Eğer geçersiz bir dilse 404 at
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