import { Link } from 'react-router-dom';
import { useGetSettingsQuery } from '../../../entities/admin/settings/api/settingsApi';

export const Footer = () => {
  const { data: settings = {} } = useGetSettingsQuery();
  
  const address = settings.CONTACT_ADDRESS || 'Av. España 1642, Trujillo, La Libertad, Perú.';
  const email = settings.CONTACT_EMAIL || 'contacto@luyocampos.com';
  const facebook = settings.SOCIAL_FACEBOOK || 'https://facebook.com';
  const instagram = settings.SOCIAL_INSTAGRAM || 'https://instagram.com';
  
  // Extract just the city/region part for the short display in footer if possible,
  // or just show the full address or a split version. For now we use the full.
  // We'll keep the original format for the visual "TRUJILLO, LA LIBERTAD - PERÚ".
  const locationText = address.toUpperCase();

  return (
    <footer className="bg-white border-t border-gray-100 font-sans">
      <div className="max-w-[1400px] mx-auto px-12 py-20 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-12">
          <h2 className="text-3xl font-serif text-[#4a362d] tracking-tight">LUYO CAMPOS</h2>
          <div className="text-[#7a90a8] text-[13px] leading-relaxed tracking-wider space-y-1 uppercase font-medium">
            <p>{locationText}</p>
            <p>EL ATELIER DIGITAL.</p>
          </div>
        </div>

        <div className="space-y-10">
          <h4 className="text-[#4a362d] font-bold text-[13px] tracking-[0.2em]">NAVEGACIÓN</h4>
          <ul className="space-y-6">
            <li><Link className="text-[#7a90a8] hover:text-[#4a362d] transition-colors text-[15px]" to="/moda-y-textil">Moda y Textil</Link></li>
            <li><Link className="text-[#7a90a8] hover:text-[#4a362d] transition-colors text-[15px]" to="/novedades-e-importaciones">Novedades e Importaciones</Link></li>
            <li><Link className="text-[#7a90a8] hover:text-[#4a362d] transition-colors text-[15px]" to="#">Ofertas</Link></li>
            <li><Link className="text-[#7a90a8] hover:text-[#4a362d] transition-colors text-[15px]" to="/nosotros">Nosotros</Link></li>
          </ul>
        </div>

        <div className="space-y-10">
          <h4 className="text-[#4a362d] font-bold text-[13px] tracking-[0.2em]">SOPORTE</h4>
          <ul className="space-y-6">
            <li><Link className="text-[#7a90a8] hover:text-[#4a362d] transition-colors text-[15px]" to="/contacto">Contacto</Link></li>
            <li><Link className="text-[#7a90a8] hover:text-[#4a362d] transition-colors text-[15px]" to="/envios-y-devoluciones">Envíos y Devoluciones</Link></li>
            <li><Link className="text-[#7a90a8] hover:text-[#4a362d] transition-colors text-[15px]" to="/preguntas-frecuentes">Preguntas Frecuentes</Link></li>
          </ul>
        </div>

        <div className="space-y-10">
          <h4 className="text-[#4a362d] font-bold text-[13px] tracking-[0.2em]">TÉRMINOS</h4>
          <ul className="space-y-6">
            <li><Link className="text-[#7a90a8] hover:text-[#4a362d] transition-colors text-[15px]" to="/privacidad">Privacidad</Link></li>
            <li><Link className="text-[#7a90a8] hover:text-[#4a362d] transition-colors text-[15px]" to="/terminos-y-condiciones">Términos y Condiciones</Link></li>
            <li><Link className="text-[#7a90a8] hover:text-[#4a362d] transition-colors text-[15px]" to="/libro-de-reclamaciones">Libro de Reclamaciones</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-12 py-12 flex justify-between items-center border-t border-gray-50">
        <p className="text-[#7a90a8] text-[11px] tracking-[0.2em] font-medium">
          © 2024 LUYO CAMPOS. EL ATELIER DIGITAL.
        </p>
        <div className="flex items-center gap-6 text-[#7a90a8]">
          <a className="hover:text-[#4a362d] transition-colors" href={facebook} target="_blank" rel="noopener noreferrer">
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7.5v4H10v12h4v-12z"/></svg>
          </a>
          <a className="hover:text-[#4a362d] transition-colors" href={instagram} target="_blank" rel="noopener noreferrer">
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
          </a>
          <a className="hover:text-[#4a362d] transition-colors" href={`mailto:${email}`}>
            <span className="material-symbols-outlined text-xl">mail</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
