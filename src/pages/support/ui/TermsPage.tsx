import { Header } from '../../../widgets/header/ui/Header';
import { Footer } from '../../../widgets/footer/ui/Footer';
import { Link } from 'react-router-dom';

export const TermsPage = () => {
  return (
    <>
      <Header />
      <main className="pt-40 pb-24 px-6 md:px-12 bg-[#f9f9f9]">
        <div className="max-w-4xl mx-auto">
          {/* Header Section */}
          <header className="mb-20 text-center md:text-left">
            <p className="font-body text-[10px] uppercase tracking-[0.3em] mb-4 text-[#2f486a] opacity-60">Aspectos Legales</p>
            <h1 className="font-serif text-5xl md:text-7xl font-extrabold tracking-tighter text-[#001c3a] leading-[1.1] mb-6">TÉRMINOS Y CONDICIONES</h1>
            <p className="font-body text-xs text-[#2f486a] tracking-widest uppercase">Última actualización: Octubre 2024</p>
          </header>

          {/* Legal Content */}
          <article className="space-y-12 font-body text-base leading-relaxed text-[#2f486a]">
            <section>
              <p className="mb-8 text-lg font-light leading-relaxed">
                Bienvenido a LUYO CAMPOS. Al acceder y utilizar nuestro sitio web, usted acepta cumplir y estar sujeto a los siguientes términos y condiciones. Lea detenidamente esta información antes de realizar cualquier transacción o navegación.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-[#001c3a]">1. Uso del sitio</h2>
              <p>El uso de este sitio web se otorga exclusivamente para fines personales y no comerciales. Queda estrictamente prohibida la reproducción, distribución, exhibición o transmisión de cualquier contenido de este sitio sin la autorización previa y por escrito de LUYO CAMPOS.</p>
              <p>Usted se compromete a no utilizar el sitio para fines ilícitos o prohibidos por estos términos, ni para dañar la integridad de nuestros sistemas digitales.</p>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-[#001c3a]">2. Privacidad de datos</h2>
              <p>En cumplimiento con las normativas internacionales de protección de datos, LUYO CAMPOS garantiza que la información personal proporcionada por nuestros usuarios es tratada con la máxima confidencialidad. Los datos recolectados se utilizan exclusivamente para:</p>
              <ul className="list-none space-y-3 pl-0 border-l-2 border-[#ff3523]/20 ml-1 pl-6">
                <li><strong className="text-[#001c3a]">A.</strong> Procesar y enviar sus pedidos de manera eficiente.</li>
                <li><strong className="text-[#001c3a]">B.</strong> Personalizar su experiencia de navegación y mejorar nuestra oferta editorial.</li>
                <li><strong className="text-[#001c3a]">C.</strong> Comunicar novedades, promociones y lanzamientos exclusivos, siempre que se haya otorgado consentimiento previo.</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-[#001c3a]">3. Propiedad Intelectual</h2>
              <p>Todo el material contenido en este sitio, incluyendo pero no limitado a logotipos, textos, fotografías, ilustraciones, diseños, clips de audio y video, son propiedad intelectual de LUYO CAMPOS o de sus licenciantes asociados. Estos activos están protegidos por leyes internacionales de derechos de autor.</p>
              <p>Cualquier uso no autorizado de los activos de marca de LUYO CAMPOS será perseguido legalmente bajo las jurisdicciones correspondientes.</p>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-[#001c3a]">4. Limitación de Responsabilidad</h2>
              <p>LUYO CAMPOS no garantiza que el sitio web esté libre de errores o que el servidor que lo pone a disposición esté libre de virus u otros componentes dañinos. No nos hacemos responsables de daños directos o indirectos derivados del uso de este sitio.</p>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-[#001c3a]">5. Enlaces a Terceros</h2>
              <p>Nuestro sitio puede contener enlaces a sitios web externos para su conveniencia. <span className="text-[#ff3523] font-medium">LUYO CAMPOS</span> no tiene control sobre dichos sitios y no asume responsabilidad alguna por sus prácticas de privacidad o contenido.</p>
            </section>

            <div className="pt-12 border-t border-[#c4c6cf]/30">
              <p className="text-sm italic opacity-70">
                Para cualquier consulta relacionada con estos términos, por favor póngase en contacto con nuestro departamento legal a través de la página de <Link to="/contacto" className="font-bold underline">Contacto</Link>.
              </p>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
};
