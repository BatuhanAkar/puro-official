import {getRequestConfig} from 'next-intl/server';
import {routing} from './routing';
 
export default getRequestConfig(async ({requestLocale}) => {
  let locale = await requestLocale;
 
  // Gelen locale geçerli mi kontrol et, değilse varsayılana dön
  if (!locale || !routing.locales.includes(locale as any)) {
    locale = routing.defaultLocale;
  }
 
  return {
    locale,
    // Mesaj dosyaların src/messages/ altındaysa yol bu:
    messages: (await import(`../messages/${locale}.json`)).default
  };
});