import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { HeroSection } from '../components/sections/HeroSection';
import { TrustStripSection } from '../components/sections/TrustStripSection';
import { AboutSection } from '../components/sections/AboutSection';
import { ProductsSection } from '../components/sections/ProductsSection';
import { PlatformTabsSection } from '../components/sections/PlatformTabsSection';
import { AiCapabilitiesSection } from '../components/sections/AiCapabilitiesSection';
import { WorkflowSection } from '../components/sections/WorkflowSection';
import { SpotlightSection } from '../components/sections/SpotlightSection';
import { SecuritySection } from '../components/sections/SecuritySection';
import { DeploymentSection } from '../components/sections/DeploymentSection';
import { IndustriesSection } from '../components/sections/IndustriesSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { ProcessSection } from '../components/sections/ProcessSection';
import { WhyNextosisSection } from '../components/sections/WhyNextosisSection';
import { BuiltToLastSection } from '../components/sections/BuiltToLastSection';
import { FinalCtaSection } from '../components/sections/FinalCtaSection';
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
      <TrustStripSection />
      <ProductsSection onRequestBrochure={onRequestBrochure} />
      <PlatformTabsSection />
      <AiCapabilitiesSection />
      <WorkflowSection />
      <AboutSection />
      <SpotlightSection />
      <SecuritySection />
      <DeploymentSection />
      <IndustriesSection />
      <ServicesSection />
      <ProcessSection />
      <WhyNextosisSection />
      <BuiltToLastSection />
      <FinalCtaSection />
      <ContactSection brochureRequestedAt={brochureRequestedAt} />
    </main>
  );
}
