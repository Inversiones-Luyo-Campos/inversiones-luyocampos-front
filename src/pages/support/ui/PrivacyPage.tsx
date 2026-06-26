import { Header } from '../../../widgets/header/ui/Header';
import { Footer } from '../../../widgets/footer/ui/Footer';
import { Link } from 'react-router-dom';

export const PrivacyPage = () => {
  return (
    <>
      <Header />
      <main className="pt-40 pb-24 px-6 md:px-12 bg-[#f9f9f9]">
        <div className="max-w-4xl mx-auto">
          {/* Header Section */}
          <header className="mb-20 text-center md:text-left">
            <p className="font-body text-[10px] uppercase tracking-[0.3em] mb-4 text-[#2f486a] opacity-60">Aspectos Legales</p>
            <h1 className="font-serif text-5xl md:text-7xl font-extrabold tracking-tighter text-[#001c3a] leading-[1.1] mb-6">POLÍTICAS DE PRIVACIDAD</h1>
            <p className="font-body text-xs text-[#2f486a] tracking-widest uppercase">Última actualización: Octubre 2024</p>
          </header>

          {/* Legal Content */}
          <article className="space-y-12 font-body text-base leading-relaxed text-[#2f486a]">
            <section>
              <p className="mb-8 text-lg font-light leading-relaxed">
                En LUYO CAMPOS valoramos y respetamos su privacidad. Esta Política de Privacidad describe cómo recopilamos, utilizamos, protegemos y compartimos su información personal cuando visita nuestra tienda virtual o realiza una compra con nosotros, en estricto cumplimiento con la Ley de Protección de Datos Personales (Ley N° 29733) de Perú.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-[#001c3a]">1. Información que Recopilamos</h2>
              <p>Cuando realiza una compra o intenta realizar una compra a través del sitio, recopilamos cierta información suya, que incluye su nombre, dirección de facturación, dirección de envío, información de pago, dirección de correo electrónico y número de teléfono. Nos referimos a esta información como "Información del Pedido".</p>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-[#001c3a]">2. ¿Cómo utilizamos su información personal?</h2>
              <p>Utilizamos la Información del Pedido que recopilamos generalmente para cumplir con los pedidos realizados a través del sitio (incluido el procesamiento de su información de pago, la organización del envío y el envío de facturas o confirmaciones de pedidos).</p>
              <p>Además, utilizamos esta información para:</p>
              <ul className="list-none space-y-3 pl-0 border-l-2 border-[#ff3523]/20 ml-1 pl-6">
                <li><strong className="text-[#001c3a]">A.</strong> Comunicarnos con usted en caso de dudas sobre su pedido.</li>
                <li><strong className="text-[#001c3a]">B.</strong> Evaluar nuestros pedidos en busca de posibles riesgos o fraudes.</li>
                <li><strong className="text-[#001c3a]">C.</strong> Proporcionarle información o publicidad relacionada con nuestros productos (siempre y cuando haya aceptado recibirla).</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-[#001c3a]">3. Privacidad de Pagos Financieros</h2>
              <p>Queremos brindarle la máxima tranquilidad: <strong>LUYO CAMPOS nunca almacena ni tiene acceso a los datos de su tarjeta de crédito o débito</strong>. Todo el procesamiento de pagos se realiza de forma cifrada a través de pasarelas de pago certificadas y seguras que cumplen con los más altos estándares internacionales (PCI-DSS).</p>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-[#001c3a]">4. Uso de Cookies</h2>
              <p>Utilizamos "Cookies" (archivos de datos que se colocan en su dispositivo y a menudo incluyen un identificador único anónimo) para mejorar y personalizar su experiencia de navegación, así como para analizar el tráfico de nuestro sitio. Puede configurar su navegador para que rechace las cookies, pero esto podría afectar el funcionamiento óptimo de la tienda.</p>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-[#001c3a]">5. Sus Derechos</h2>
              <p>Como residente en Perú, usted tiene derecho a acceder a la información personal que tenemos sobre usted y a solicitar que su información personal se corrija, actualice o elimine (Derechos ARCO). Si desea ejercer este derecho, comuníquese con nosotros a través de la información de contacto que se proporciona a continuación.</p>
            </section>

            <div className="pt-12 border-t border-[#c4c6cf]/30">
              <p className="text-sm italic opacity-70">
                Para solicitar la eliminación de sus datos, dudas sobre nuestra política de privacidad o cualquier otra consulta legal, por favor póngase en contacto a través de la página de <Link to="/contacto" className="font-bold underline">Contacto</Link>.
              </p>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
};
