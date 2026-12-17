import React from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { TrustSection } from '../components/sections/TrustSection';
import { AboutSection } from '../components/sections/AboutSection';
import { CertificationsSection } from '../components/sections/CertificationsSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { IndustriesSection } from '../components/sections/IndustriesSection';
import { WhySonAgniSection } from '../components/sections/WhySonAgniSection';
import { ProcessSection } from '../components/sections/ProcessSection';
import { PersonnelShowcaseSection } from '../components/sections/PersonnelShowcaseSection';
import { ComplianceSection } from '../components/sections/ComplianceSection';
import { CoverageSection } from '../components/sections/CoverageSection';
import { BlogSection } from '../components/sections/BlogSection';
import { CareersSection } from '../components/sections/CareersSection';
import { FAQSection } from '../components/sections/FAQSection';
import { ContactSection } from '../components/sections/ContactSection';

interface HomePageProps {
  onOpenQuoteModalWithContext: (serviceName?: string, industryName?: string) => void;
  modalService: string;
  modalIndustry: string;
}

export const HomePage: React.FC<HomePageProps> = ({
  onOpenQuoteModalWithContext,
  modalService,
  modalIndustry,
}) => {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToServices = () => {
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="flex-1">
      {/* 1. Hero */}
      <HeroSection
        onOpenAssessment={() => onOpenQuoteModalWithContext('Site Security Assessment')}
        onExploreServices={scrollToServices}
      />

      {/* 2. Trust Indicators */}
      <TrustSection />

      {/* 3. About Section */}
      <AboutSection
        onLearnMoreServices={scrollToServices}
        onRequestAssessment={() => onOpenQuoteModalWithContext('Site Security Assessment')}
      />

      {/* 4. Our Certifications */}
      <CertificationsSection />

      {/* 5. Services (3-Card Carousel Slider with View All Button) */}
      <ServicesSection
        onSelectServiceForQuote={(serviceTitle) => onOpenQuoteModalWithContext(serviceTitle)}
      />

      {/* 5. Industries We Protect */}
      <IndustriesSection
        onSelectIndustryForQuote={(industryName) => onOpenQuoteModalWithContext(undefined, industryName)}
      />

      {/* 6. Why SON AGNI */}
      <WhySonAgniSection />

      {/* 7. Process */}
      <ProcessSection
        onRequestAssessment={() => onOpenQuoteModalWithContext('Stage 01 Assessment')}
      />

      {/* 8. Personnel Showcase */}
      <PersonnelShowcaseSection />

      {/* 9. Compliance */}
      <ComplianceSection onRequestCompliance={scrollToContact} />

      {/* 10. Coverage */}
      <CoverageSection
        onContactLocation={(city) => onOpenQuoteModalWithContext(`Deployment in ${city}`)}
      />

      {/* 11. Security Blog & Advisories */}
      <BlogSection />

      {/* 12. Careers */}
      <CareersSection />

      {/* 13. FAQ */}
      <FAQSection onContactSupport={scrollToContact} />

      {/* 14. Contact & Quote */}
      <ContactSection
        initialService={modalService}
        initialIndustry={modalIndustry}
      />
    </main>
  );
};
