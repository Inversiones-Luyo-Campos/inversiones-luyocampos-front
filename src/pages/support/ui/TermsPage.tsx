import { Header } from '../../../widgets/header/ui/Header';
import { Footer } from '../../../widgets/footer/ui/Footer';
import { Link } from 'react-router-dom';
import { useGetSettingsQuery } from '../../../entities/admin/settings/api/settingsApi';

export const TermsPage = () => {
  const { data: settings = {}, isLoading } = useGetSettingsQuery();

  const rawDate = settings.POLICY_TERMS?.updatedAt;
  const formattedDate = rawDate 
    ? new Date(rawDate).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })
    : 'Octubre 2024';

  return (
    <>
      <Header />
      <main className="pt-40 pb-24 px-6 md:px-12 bg-[#f9f9f9] overflow-hidden">
        <div className="max-w-4xl mx-auto">
          {/* Header Section */}
          <header className="mb-20 text-center md:text-left">
            <p className="font-body text-[10px] uppercase tracking-[0.3em] mb-4 text-[#2f486a] opacity-60">Aspectos Legales</p>
            <h1 className="font-serif text-5xl md:text-7xl font-extrabold tracking-tighter text-[#001c3a] leading-[1.1] mb-6">TÉRMINOS Y CONDICIONES</h1>
            <p className="font-body text-xs text-[#2f486a] tracking-widest uppercase">Última actualización: {formattedDate}</p>
          </header>

          {/* Legal Content */}
          <article className="space-y-12 font-body text-base leading-relaxed text-[#2f486a]">
            {isLoading ? (
              <p className="text-center py-20 uppercase tracking-widest text-xs">Cargando términos...</p>
            ) : settings.POLICY_TERMS?.value ? (
              <div dangerouslySetInnerHTML={{ __html: settings.POLICY_TERMS.value }} />
            ) : (
              <p className="text-center py-20 text-error">Los términos y condiciones aún no han sido configurados.</p>
            )}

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
