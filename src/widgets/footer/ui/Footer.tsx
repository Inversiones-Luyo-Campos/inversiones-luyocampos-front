import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 font-sans">
      <div className="max-w-[1400px] mx-auto px-12 py-20 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-12">
          <h2 className="text-3xl font-serif text-[#4a362d] tracking-tight">LUYO CAMPOS</h2>
          <div className="text-[#7a90a8] text-[13px] leading-relaxed tracking-wider space-y-1 uppercase font-medium">
            <p>TRUJILLO, LA LIBERTAD - PERÚ</p>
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
          <a className="hover:text-[#4a362d] transition-colors" href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <span className="material-symbols-outlined text-xl">public</span>
          </a>
          <a className="hover:text-[#4a362d] transition-colors" href="mailto:contacto@luyocampos.com">
            <span className="material-symbols-outlined text-xl">mail</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
