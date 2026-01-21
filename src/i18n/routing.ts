import {defineRouting} from 'next-intl/routing';
import {createNavigation} from 'next-intl/navigation';
 
export const routing = defineRouting({
  locales: ['en', 'tr', 'de', 'fr'], // Desteklediğin diller
  defaultLocale: 'en'                // Varsayılan dil
});
 
// Link ve useRouter'ı buradan export ediyoruz ki projede kullanabilelim
export const {Link, redirect, usePathname, useRouter} = createNavigation(routing);