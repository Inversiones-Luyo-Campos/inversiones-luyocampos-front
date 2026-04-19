export const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 font-sans">
      <div className="max-w-[1400px] mx-auto px-12 py-20 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-12">
          <h2 className="text-3xl font-serif text-[#4a362d] tracking-tight">LUYO CAMPOS</h2>
          <div className="text-[#7a90a8] text-[13px] leading-relaxed tracking-wider space-y-1 uppercase font-medium">
            <p>AV. LAS ARTES NORTE 450</p>
            <p>SAN BORJA, LIMA - PERÚ</p>
            <p>EL ATELIER DIGITAL.</p>
          </div>
        </div>
        
        <div className="space-y-10">
          <h4 className="text-[#4a362d] font-bold text-[13px] tracking-[0.2em]">NAVEGACIÓN</h4>
          <ul className="space-y-6">
            <li><a className="text-[#7a90a8] hover:text-[#4a362d] transition-colors text-[15px]" href="#">Colecciones</a></li>
            <li><a className="text-[#7a90a8] hover:text-[#4a362d] transition-colors text-[15px]" href="#">Novedades</a></li>
            <li><a className="text-[#7a90a8] hover:text-[#4a362d] transition-colors text-[15px]" href="#">Ofertas</a></li>
            <li><a className="text-[#7a90a8] hover:text-[#4a362d] transition-colors text-[15px]" href="#">Nosotros</a></li>
          </ul>
        </div>

        <div className="space-y-10">
          <h4 className="text-[#4a362d] font-bold text-[13px] tracking-[0.2em]">SOPORTE</h4>
          <ul className="space-y-6">
            <li><a className="text-[#7a90a8] hover:text-[#4a362d] transition-colors text-[15px]" href="#">Contacto</a></li>
            <li><a className="text-[#7a90a8] hover:text-[#4a362d] transition-colors text-[15px]" href="#">Envíos y Devoluciones</a></li>
            <li><a className="text-[#7a90a8] hover:text-[#4a362d] transition-colors text-[15px]" href="#">Guía de Tallas</a></li>
            <li><a className="text-[#7a90a8] hover:text-[#4a362d] transition-colors text-[15px]" href="#">Preguntas Frecuentes</a></li>
          </ul>
        </div>

        <div className="space-y-10">
          <h4 className="text-[#4a362d] font-bold text-[13px] tracking-[0.2em]">TÉRMINOS</h4>
          <ul className="space-y-6">
            <li><a className="text-[#7a90a8] hover:text-[#4a362d] transition-colors text-[15px]" href="#">Privacidad</a></li>
            <li><a className="text-[#7a90a8] hover:text-[#4a362d] transition-colors text-[15px]" href="#">Condiciones de Uso</a></li>
            <li><a className="text-[#7a90a8] hover:text-[#4a362d] transition-colors text-[15px]" href="#">Libro de Reclamaciones</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-[1400px] mx-auto px-12 py-12 flex justify-between items-center border-t border-gray-50">
        <p className="text-[#7a90a8] text-[11px] tracking-[0.2em] font-medium">
          © 2024 LUYO CAMPOS. EL ATELIER DIGITAL.
        </p>
        <div className="flex items-center gap-6 text-[#7a90a8]">
          <a className="hover:text-[#4a362d] transition-colors" href="#">
            <span className="material-symbols-outlined text-xl">public</span>
          </a>
          <a className="hover:text-[#4a362d] transition-colors" href="#">
            <span className="material-symbols-outlined text-xl">mail</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
