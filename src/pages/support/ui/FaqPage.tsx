import { useState } from 'react';
import { Header } from '../../../widgets/header/ui/Header';
import { Footer } from '../../../widgets/footer/ui/Footer';
import { Link } from 'react-router-dom';

interface FaqItemProps {
  question: string;
  children: React.ReactNode;
}

const FaqAccordionItem = ({ question, children }: FaqItemProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-surface-container-high last:border-0 pb-4">
      <button 
        className="w-full flex justify-between items-center text-left py-2 group" 
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-body text-lg text-primary group-hover:text-secondary transition-colors">
          {question}
        </span>
        <span className={`material-symbols-outlined text-secondary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          expand_more
        </span>
      </button>
      <div 
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100 mt-2' : 'max-h-0 opacity-0'}`}
      >
        <div className="font-body text-sm text-secondary pr-12 space-y-4 pb-4">
          {children}
        </div>
      </div>
    </div>
  );
};

export const FaqPage = () => {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-40 pb-32 px-6 md:px-12 max-w-5xl mx-auto">
        {/* Header Section */}
        <section className="text-center mb-24">
          <h1 className="font-headline text-5xl md:text-7xl text-primary mb-8 font-bold tracking-tighter">PREGUNTAS FRECUENTES</h1>
          <div className="h-1 w-24 bg-on-primary-container mx-auto mb-8"></div>
          <p className="font-body text-secondary text-sm max-w-2xl mx-auto mb-12">
            Encuentra respuestas a las consultas más comunes sobre nuestros productos textiles, envíos y políticas del atelier.
          </p>
          
          {/* Search Bar Modern */}
          <div className="relative max-w-xl mx-auto">
            <span className="material-symbols-outlined absolute left-0 bottom-3 text-secondary">search</span>
            <input 
              className="w-full bg-transparent border-0 border-b border-outline-variant focus:border-primary focus:ring-0 pl-10 pb-3 font-body text-sm text-primary placeholder:text-outline-variant transition-colors rounded-none" 
              placeholder="Buscar preguntas..." 
              type="text"
            />
          </div>
        </section>

        {/* FAQ Accordion Container */}
        <section className="bg-white shadow-[0_10px_40px_-10px_rgba(47,72,106,0.06)] rounded-lg p-8 md:p-12 mb-24">
          <h2 className="font-headline text-2xl text-primary mb-12 font-light border-b border-surface-container-low pb-6">Consultas Generales</h2>
          
          <div className="flex flex-col gap-6">
            <FaqAccordionItem question="¿Cuáles son los plazos de entrega para pedidos nacionales?">
              <p>
                Los pedidos nacionales estándar suelen procesarse en 1-2 días hábiles en nuestro atelier. El tránsito estimado es de 3 a 5 días hábiles adicionales, dependiendo de su ubicación exacta. Recibirá un número de seguimiento tan pronto como su paquete sea despachado.
              </p>
            </FaqAccordionItem>

            <FaqAccordionItem question="¿Cómo puedo realizar un cambio o devolución?">
              <p>
                Mantenemos una política de devoluciones de <strong>30 días</strong> desde la recepción de su pedido. Los textiles deben encontrarse en su estado original, sin cortar y sin lavar.
              </p>
              <p>
                Para iniciar el proceso, por favor contacte a nuestro equipo de soporte con su número de orden. Le proporcionaremos las instrucciones detalladas y una etiqueta de envío si corresponde.
              </p>
            </FaqAccordionItem>

            <FaqAccordionItem question="¿Los textiles importados cuentan con certificación de sostenibilidad?">
              <p>
                Gran parte de nuestra colección de importaciones selectas cuenta con certificaciones internacionales como OEKO-TEX® o GOTS. Puede verificar la información específica de sostenibilidad en la página de detalles de cada producto o contactar a nuestros asesores.
              </p>
            </FaqAccordionItem>

            <FaqAccordionItem question="¿Ofrecen asesoría personalizada para compras de textiles al por mayor?">
              <p>
                Sí. Para diseñadores, talleres y compras de gran volumen, ofrecemos un servicio de consultoría privada. Un especialista le guiará a través de nuestros catálogos exclusivos, opciones de importación directa y estructura de precios preferenciales.
              </p>
            </FaqAccordionItem>
          </div>
        </section>

        {/* Call to Action Banner */}
        <section className="bg-surface-container-low rounded-lg p-12 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          {/* Decorative abstract shape */}
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-surface-container-high rounded-full opacity-50 pointer-events-none"></div>
          
          <div className="z-10">
            <h3 className="font-headline text-3xl text-primary mb-2 font-bold tracking-tight">¿No encuentras lo que buscas?</h3>
            <p className="font-body text-sm text-secondary">Nuestro equipo de atención está disponible para resolver consultas específicas.</p>
          </div>
          
          <div className="z-10 shrink-0">
            <Link to="/contacto" className="bg-gradient-to-br from-[#ff3523] to-[#ffb4a8] text-white hover:opacity-90 font-body text-xs uppercase tracking-widest font-bold py-4 px-8 rounded-md flex items-center gap-3 transition-all hover:-translate-y-1">
              CONTACTAR SOPORTE
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};
