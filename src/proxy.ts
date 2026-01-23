import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Statik dosyalar ve API hariç her şeyi yakala

  matcher: [
    // 1. Dil öneklerini yakala
    '/', // Ana dizini de ekleyelim ki yönlendirme sağlıklı başlasın
    '/(tr|en|de|fr)/:path*',

    // 2. Statik dosyaları i18n dışında tut
    // Buraya robots.txt ve sitemap.xml'i ekliyoruz:
    '/((?!api|_next/static|_next/image|assets|favicon.ico|robots.txt|sitemap.xml|apple-touch-icon.png|manifest.json|.*\\.png$|.*\\.ico$|.*\\.svg$).*)',
  ],
};