import { Header } from '../../../widgets/header/ui/Header';
import { Footer } from '../../../widgets/footer/ui/Footer';
import { Link } from 'react-router-dom';
import { useGetSettingsQuery } from '../../../entities/admin/settings/api/settingsApi';

export const PrivacyPage = () => {
  const { data: settings = {}, isLoading } = useGetSettingsQuery();

  const rawDate = settings.POLICY_PRIVACY?.updatedAt;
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
            <h1 className="font-serif text-5xl md:text-7xl font-extrabold tracking-tighter text-[#001c3a] leading-[1.1] mb-6">POLÍTICAS DE PRIVACIDAD</h1>
            <p className="font-body text-xs text-[#2f486a] tracking-widest uppercase">Última actualización: {formattedDate}</p>
          </header>

          {/* Legal Content */}
          <article className="space-y-12 font-body text-base leading-relaxed text-[#2f486a]">
            {isLoading ? (
              <p className="text-center py-20 uppercase tracking-widest text-xs">Cargando políticas...</p>
            ) : settings.POLICY_PRIVACY?.value ? (
              <div 
                className="break-words whitespace-pre-wrap [&_p]:mb-4 [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:mb-4 [&_h1]:text-[#001c3a] [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mb-3 [&_h2]:text-[#001c3a] [&_h3]:text-xl [&_h3]:font-bold [&_h3]:mb-2 [&_h3]:text-[#001c3a] [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-4 [&_strong]:font-bold [&_em]:italic [&_a]:underline [&_a]:text-primary"
                dangerouslySetInnerHTML={{ __html: settings.POLICY_PRIVACY.value }} 
              />
            ) : (
              <p className="text-center py-20 text-error">Las políticas de privacidad aún no han sido configuradas.</p>
            )}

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
