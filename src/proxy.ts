import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Statik dosyalar ve API hariç her şeyi yakala
  matcher: [
    // 1. Dil öneklerini yakala
    '/(tr|en|de|fr)/:path*',

    // 2. Statik dosyaları i18n dışında tut
    // Bu regex: manifest.json, browserconfig, faviconlar ve apple/android ikonlarını korur
    '/((?!api|_next/static|_next/image|assets|favicon.ico|apple-touch-icon.png|apple-touch-icon-precomposed.png|manifest.json|browserconfig.xml|.*\\.png$|.*\\.ico$|.*\\.svg$).*)'],
};