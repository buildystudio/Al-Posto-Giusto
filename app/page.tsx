import { Navbar } from '@/components/layout/Navbar';
import { HeroSection } from '@/components/hero/HeroSection';
import { ItalianTicker } from '@/components/common/ItalianTicker';
import { StorySection } from '@/components/story/StorySection';
import { InteractiveMenu } from '@/components/menu/InteractiveMenu';
import { EditorialGallerySection } from '@/components/gallery/EditorialGallerySection';
import { PressSection } from '@/components/press/PressSection';
import { VisitSection } from '@/components/visit/VisitSection';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/common/FloatingWhatsApp';
import {
  generateFaqSchema,
  generateRestaurantSchema,
  safeJsonLd,
} from '@/lib/schema';

export default function HomePage() {
  const restaurantSchema = generateRestaurantSchema();
  const faqSchema = generateFaqSchema();

  return (
    <div className="min-h-screen bg-sand text-charcoal">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(restaurantSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema) }}
      />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <div id="top" className="h-0 w-0" aria-hidden="true" />
        <HeroSection />
        <div className="relative z-10 bg-sand shadow-[0_-24px_64px_rgba(24,18,16,0.48)]">
          <ItalianTicker />
          <StorySection />
          <InteractiveMenu />
          <EditorialGallerySection />
          <PressSection />
          <VisitSection />
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
