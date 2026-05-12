import { Header } from '../../../widgets/header/ui/Header';
import { Hero } from '../../../widgets/hero/ui/Hero';
import { FashionSection } from '../../../widgets/fashion/ui/FashionSection';
import { NovedadesSection } from '../../../widgets/novedades/ui/NovedadesSection';
import { NewsletterSection } from '../../../widgets/newsletter/ui/NewsletterSection';
import { Footer } from '../../../widgets/footer/ui/Footer';
import { WhatsAppButton } from '../../../widgets/whatsapp/ui/WhatsAppButton';

export const HomePage = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FashionSection />
        <NovedadesSection />
        <NewsletterSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
};
