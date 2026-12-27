import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { ProductsSection } from '../components/sections/ProductsSection';
import { SpotlightSection } from '../components/sections/SpotlightSection';
import { PlatformSection } from '../components/sections/PlatformSection';
import { SecuritySection } from '../components/sections/SecuritySection';
import { IndustriesSection } from '../components/sections/IndustriesSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { ProcessSection } from '../components/sections/ProcessSection';
import { WhyNextosisSection } from '../components/sections/WhyNextosisSection';
import { BuiltToLastSection } from '../components/sections/BuiltToLastSection';
import { ContactSection } from '../components/sections/ContactSection';

interface HomePageProps {
  brochureRequestedAt: number;
  onRequestBrochure: () => void;
}

export function HomePage({
  brochureRequestedAt,
  onRequestBrochure,
}: HomePageProps) {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      }
    }
  }, [hash]);

  return (
    <main id="main">
      <HeroSection />
      <AboutSection />
      <ProductsSection onRequestBrochure={onRequestBrochure} />
      <SpotlightSection />
      <PlatformSection />
      <SecuritySection />
      <IndustriesSection />
      <ServicesSection />
      <ProcessSection />
      <WhyNextosisSection />
      <BuiltToLastSection />
      <ContactSection brochureRequestedAt={brochureRequestedAt} />
    </main>
  );
}
