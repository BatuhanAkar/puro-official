import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { ScrollLink, MobileMenu, FadeIn, LaunchButton } from "@/components/landing/LandingPageClient";
import HeroSection from "@/components/landing/HeroSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import HowItWorks from "@/components/landing/HowItWorks";
import Testimonials from "@/components/landing/Testimonials";
import DownloadSection from "@/components/landing/DownloadSection";
import Footer from "@/components/landing/Footer";
import AboutSection from '@/components/landing/AboutSection';

export default function Page() {
  const t = useTranslations('Nav');
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#F5F8FA]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">

            {/* Logo */}
            <ScrollLink id="hero" className="flex items-center space-x-3 cursor-pointer">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-gluten-free-green to-gluten-free-green-dark rounded-2xl flex items-center justify-center shadow-lg">
                <Image
                  src="/apple-touch-icon.png" // Public klasöründeki logonun adı
                  alt="PURO Logo"
                  width={48}
                  height={48}
                  className="object-contain rounded-xl shadow-md transition-transform group-hover:scale-110"
                />
              </div>
              <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-gluten-free-green to-gluten-free-green-dark text-transparent bg-clip-text">
                PURO
              </span>
            </ScrollLink>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <ScrollLink id="features" className="text-gray-700 hover:text-gluten-free-green transition-colors font-medium cursor-pointer">
                {t('features')}
              </ScrollLink>
              <ScrollLink id="how-it-works" className="text-gray-700 hover:text-gluten-free-green transition-colors font-medium cursor-pointer">
                {t('howItWorks')}
              </ScrollLink>
              <ScrollLink id="about" className="text-gray-700 hover:text-gluten-free-green transition-colors font-medium cursor-pointer">
                {t('whypuro')}
              </ScrollLink>
              <ScrollLink id="testimonials" className="text-gray-700 hover:text-gluten-free-green transition-colors font-medium cursor-pointer">
                {t('testimonials')}
              </ScrollLink>
              <ScrollLink id="download" className="text-gray-700 hover:text-gluten-free-green transition-colors font-medium cursor-pointer">
                {t('download')}
              </ScrollLink>

              {/* Launch App Butonu - t('launchApp') değerini prop olarak gönderiyoruz */}
              <LaunchButton
                className="px-6 py-2.5 bg-gradient-to-r from-gluten-free-green to-gluten-free-green-dark text-white rounded-full hover:shadow-lg hover:scale-105 transition-all font-semibold"
                text={t('launchApp')}
              />
            </div>

            {/* Mobile Menu */}
            <MobileMenu>
              <div className="px-4 py-4 space-y-3">
                <ScrollLink id="features" className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-muted rounded-lg transition-colors font-medium">
                  {t('features')}
                </ScrollLink>
                <ScrollLink id="how-it-works" className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-muted rounded-lg transition-colors font-medium">
                  {t('howItWorks')}
                </ScrollLink>
                <ScrollLink id="about" className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-muted rounded-lg transition-colors font-medium">
                  {t('whypuro')}
                </ScrollLink>
                <ScrollLink id="testimonials" className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-muted rounded-lg transition-colors font-medium">
                  {t('testimonials')}
                </ScrollLink>
                <ScrollLink id="download" className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-muted rounded-lg transition-colors font-medium">
                  {t('download')}
                </ScrollLink>
                <LaunchButton
                  className="block w-full px-4 py-2.5 bg-gradient-to-r from-gluten-free-green to-gluten-free-green-dark text-white rounded-lg font-semibold shadow-md text-center"
                />
              </div>
            </MobileMenu>

          </div>
        </div>
      </nav>

      <main>
        <HeroSection />
        <FeaturesSection />
        <AboutSection />
        <HowItWorks />
        <Testimonials />
        <DownloadSection />
      </main>
      <Footer />
    </div>
  );
}
