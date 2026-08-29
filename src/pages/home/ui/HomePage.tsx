import { Header } from '../../../widgets/header/ui/Header';
import { Hero } from '../../../widgets/hero/ui/Hero';
import { FashionSection } from '../../../widgets/fashion/ui/FashionSection';
import { ArrivalsSection } from '../../../widgets/arrivals/ui/ArrivalsSection';
import { NewsletterSection } from '../../../widgets/newsletter/ui/NewsletterSection';
import { Footer } from '../../../widgets/footer/ui/Footer';
import { WhatsAppButton } from '../../../widgets/whatsapp/ui/WhatsAppButton';
import { ActiveOffersBanner } from '../../../widgets/offers/ui/ActiveOffersBanner';
import { BrandsCarousel } from '../../../widgets/brands/ui/BrandsCarousel';

export const HomePage = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ActiveOffersBanner />
        <FashionSection />
        <BrandsCarousel />
        <ArrivalsSection />
        <NewsletterSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
};
