import { Header } from '../../../widgets/header/ui/Header';
import { Footer } from '../../../widgets/footer/ui/Footer';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export const ShippingPolicyPage = () => {
  const [activeSection, setActiveSection] = useState('envios');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );

    const sections = ['envios', 'devoluciones', 'garantia'];
    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header />
      <main className="pt-40 pb-24 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden md:overflow-visible">
        {/* Header Section */}
        <header className="mb-16 md:mb-24">
          <h1 className="text-4xl md:text-7xl font-serif tracking-tighter text-primary font-bold mb-4 break-words">POLÍTICAS DE ENVÍO Y DEVOLUCIÓN</h1>
          <div className="h-1 w-24 bg-on-primary-container"></div>
          <p className="mt-8 text-secondary max-w-2xl font-body text-sm leading-relaxed">
            Nuestra promesa de calidad se extiende hasta la entrega en su puerta. Revise nuestras directrices detalladas para asegurar una experiencia de adquisición excepcional.
          </p>
        </header>
        
        <div className="flex flex-col md:flex-row gap-16 items-start">
          {/* Sticky Sidebar Index */}
          <aside className="w-full md:w-1/4 relative md:sticky top-auto md:top-40 bg-surface/90 md:bg-transparent z-10 py-4 md:py-0">
            <nav className="flex flex-col space-y-6">
              <div className="group cursor-pointer">
                <a className={`flex items-center gap-4 transition-colors ${activeSection === 'envios' ? 'text-primary' : 'text-secondary group-hover:text-primary'}`} href="#envios">
                  <span className={`text-xs tracking-widest font-body ${activeSection === 'envios' ? 'font-bold' : 'font-medium'}`}>01</span>
                  <span className={`text-sm uppercase tracking-widest font-body font-bold`}>Envíos</span>
                </a>
                <div className={`mt-2 h-[1px] transition-all duration-300 ${activeSection === 'envios' ? 'w-full bg-on-primary-container' : 'w-0 bg-secondary group-hover:w-full'}`}></div>
              </div>
              <div className="group cursor-pointer">
                <a className={`flex items-center gap-4 transition-colors ${activeSection === 'devoluciones' ? 'text-primary' : 'text-secondary group-hover:text-primary'}`} href="#devoluciones">
                  <span className={`text-xs tracking-widest font-body ${activeSection === 'devoluciones' ? 'font-bold' : 'font-medium'}`}>02</span>
                  <span className={`text-sm uppercase tracking-widest font-body font-bold`}>Devoluciones</span>
                </a>
                <div className={`mt-2 h-[1px] transition-all duration-300 ${activeSection === 'devoluciones' ? 'w-full bg-on-primary-container' : 'w-0 bg-secondary group-hover:w-full'}`}></div>
              </div>
              <div className="group cursor-pointer">
                <a className={`flex items-center gap-4 transition-colors ${activeSection === 'garantia' ? 'text-primary' : 'text-secondary group-hover:text-primary'}`} href="#garantia">
                  <span className={`text-xs tracking-widest font-body ${activeSection === 'garantia' ? 'font-bold' : 'font-medium'}`}>03</span>
                  <span className={`text-sm uppercase tracking-widest font-body font-bold`}>Garantía</span>
                </a>
                <div className={`mt-2 h-[1px] transition-all duration-300 ${activeSection === 'garantia' ? 'w-full bg-on-primary-container' : 'w-0 bg-secondary group-hover:w-full'}`}></div>
              </div>
              <div className="mt-12 pt-12 border-t border-outline-variant/10">
                <p className="text-[10px] uppercase tracking-[0.2em] text-secondary/60 mb-4">¿Necesita asistencia?</p>
                <Link to="/contacto" className="flex items-center gap-2 text-on-primary-container hover:translate-x-2 transition-transform">
                  <span className="text-xs font-bold font-body">CONTACTAR SOPORTE</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </nav>
          </aside>
          
          {/* Content Area */}
          <div className="w-full md:w-3/4 space-y-24">
            {/* Section 1: Tiempos de Entrega */}
            <section className="scroll-mt-40" id="envios">
              <h2 className="text-2xl font-serif font-bold text-primary mb-8 tracking-tight">1. Tiempos de Entrega</h2>
              <div className="space-y-8 text-secondary font-body leading-relaxed text-sm">
                <p>
                  En <span className="font-bold text-primary">LUYO CAMPOS</span>, entendemos que la prontitud es esencial. Procesamos todos los pedidos en un plazo de 24 a 48 horas hábiles tras la confirmación del pago.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                  <div className="p-8 bg-surface-container-low rounded-lg border-l-4 border-on-primary-container">
                    <h3 className="text-primary font-bold mb-2 font-body uppercase tracking-wider text-xs">Envíos Locales</h3>
                    <p className="text-secondary">Entrega estimada de 2 a 3 días hábiles. Cobertura completa en el área metropolitana.</p>
                  </div>
                  <div className="p-8 bg-surface-container-low rounded-lg">
                    <h3 className="text-primary font-bold mb-2 font-body uppercase tracking-wider text-xs">Envíos Nacionales</h3>
                    <p className="text-secondary">Entrega estimada de 5 a 7 días hábiles a través de nuestros aliados logísticos certificados.</p>
                  </div>
                </div>
                <p className="mt-8 italic text-on-secondary-fixed-variant">
                  * Los tiempos pueden variar durante temporadas de alta demanda o eventos de importación masiva. Se proporcionará un número de seguimiento para cada envío.
                </p>
              </div>
            </section>
            
            {/* Section 2: Condiciones de Reembolso */}
            <section className="scroll-mt-40" id="devoluciones">
              <h2 className="text-2xl font-serif font-bold text-primary mb-8 tracking-tight">2. Condiciones de Reembolso</h2>
              <div className="space-y-8 text-secondary font-body leading-relaxed text-sm">
                <p>
                  Nuestra política de satisfacción garantizada le permite solicitar un reembolso o cambio bajo las siguientes condiciones estrictas para mantener la integridad de nuestras colecciones:
                </p>
                <ul className="space-y-6 list-none">
                  <li className="flex gap-4 items-start">
                    <span className="material-symbols-outlined text-on-primary-container shrink-0">check_circle</span>
                    <div>
                      <span className="text-primary font-bold block mb-1">Estado del Producto</span>
                      El artículo debe estar sin usar, en las mismas condiciones en que lo recibió y en su embalaje original con etiquetas intactas.
                    </div>
                  </li>
                  <li className="flex gap-4 items-start">
                    <span className="material-symbols-outlined text-on-primary-container shrink-0">check_circle</span>
                    <div>
                      <span className="text-primary font-bold block mb-1">Plazo de Solicitud</span>
                      Dispone de un máximo de 15 días naturales a partir de la recepción del pedido para iniciar el trámite.
                    </div>
                  </li>
                  <li className="flex gap-4 items-start">
                    <span className="material-symbols-outlined text-on-primary-container shrink-0">check_circle</span>
                    <div>
                      <span className="text-primary font-bold block mb-1">Excepciones</span>
                      Las prendas íntimas, productos en oferta final o artículos de importación bajo pedido especial no admiten devolución a menos que presenten defectos de fábrica.
                    </div>
                  </li>
                </ul>
                <div className="bg-primary text-white p-12 mt-12 relative overflow-hidden">
                  <div className="relative z-10">
                    <h3 className="text-xl font-serif mb-4">Proceso de Retorno</h3>
                    <p className="text-sm text-surface-variant mb-6">Para iniciar una devolución, inicie sesión en su cuenta, diríjase a su historial de pedidos y genere un ticket de retorno anexando la evidencia fotográfica si aplica.</p>
                    <Link to="/profile/orders" className="inline-block bg-on-primary-container text-white px-8 py-4 text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-all rounded-md">Iniciar Proceso</Link>
                  </div>
                  {/* Aesthetic Gradient */}
                  <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-on-primary-container/20 rounded-full blur-3xl"></div>
                </div>
              </div>
            </section>
            
            {/* Section 3: Garantía */}
            <section className="scroll-mt-40" id="garantia">
              <h2 className="text-2xl font-serif font-bold text-primary mb-8 tracking-tight">3. Cobertura de Garantía</h2>
              <div className="space-y-6 text-secondary font-body leading-relaxed text-sm">
                <p>
                  Todos nuestros productos textiles y accesorios cuentan con una garantía limitada de 30 días contra defectos de fabricación en costuras, herrajes y decoloración anómala.
                </p>
                <p>
                  La garantía no cubre daños causados por uso indebido, lavado inadecuado o alteraciones realizadas por terceros ajenos a LUYO CAMPOS.
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};
