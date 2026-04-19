import React from 'react';
import { Link } from 'react-router-dom';
import { MdLanguage, MdEmail } from 'react-icons/md';

export const Footer: React.FC = () => {
  return (
    <footer className="py-16 mt-24 bg-white border-t border-gray-100">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="grid grid-cols-1 gap-12 mb-16 md:grid-cols-4">
          <div className="space-y-6">
            <div className="text-2xl font-serif text-[#3a2a24] uppercase tracking-tight">LUYO CAMPOS</div>
            <div className="text-[11px] leading-relaxed text-[#476083] uppercase tracking-widest">
              AV. LAS ARTES NORTE 450<br />
              SAN BORJA, LIMA - PERÚ<br />
              EL ATELIER DIGITAL.
            </div>
          </div>
          <div className="space-y-6">
            <h4 className="font-serif text-sm font-bold text-[#3a2a24] uppercase tracking-widest">NAVEGACIÓN</h4>
            <div className="flex flex-col space-y-4">
              <Link to="/colecciones" className="text-[#476083] text-sm hover:text-[#ff3523] transition-colors">Colecciones</Link>
              <Link to="/novedades" className="text-[#476083] text-sm hover:text-[#ff3523] transition-colors">Novedades</Link>
              <Link to="/ofertas" className="text-[#476083] text-sm hover:text-[#ff3523] transition-colors">Ofertas</Link>
              <Link to="/nosotros" className="text-[#476083] text-sm hover:text-[#ff3523] transition-colors">Nosotros</Link>
            </div>
          </div>
          <div className="space-y-6">
            <h4 className="font-serif text-sm font-bold text-[#3a2a24] uppercase tracking-widest">SOPORTE</h4>
            <div className="flex flex-col space-y-4">
              <Link to="/contacto" className="text-[#476083] text-sm hover:text-[#ff3523] transition-colors">Contacto</Link>
              <Link to="/envios" className="text-[#476083] text-sm hover:text-[#ff3523] transition-colors">Envíos y Devoluciones</Link>
              <Link to="/guia-tallas" className="text-[#476083] text-sm hover:text-[#ff3523] transition-colors">Guía de Tallas</Link>
              <Link to="/faq" className="text-[#476083] text-sm hover:text-[#ff3523] transition-colors">Preguntas Frecuentes</Link>
            </div>
          </div>
          <div className="space-y-6">
            <h4 className="font-serif text-sm font-bold text-[#3a2a24] uppercase tracking-widest">TÉRMINOS</h4>
            <div className="flex flex-col space-y-4">
              <Link to="/privacidad" className="text-[#476083] text-sm hover:text-[#ff3523] transition-colors">Privacidad</Link>
              <Link to="/condiciones" className="text-[#476083] text-sm hover:text-[#ff3523] transition-colors">Condiciones de Uso</Link>
              <Link to="/reclamaciones" className="text-[#476083] text-sm hover:text-[#ff3523] transition-colors">Libro de Reclamaciones</Link>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center">
          <div className="text-[10px] font-medium tracking-[0.2em] text-[#476083] uppercase mb-4 md:mb-0">
            © 2024 LUYO CAMPOS. EL ATELIER DIGITAL.
          </div>
          <div className="flex items-center space-x-6">
            <MdLanguage className="text-[#476083] text-lg hover:text-[#ff3523] cursor-pointer" />
            <MdEmail className="text-[#476083] text-lg hover:text-[#ff3523] cursor-pointer" />
          </div>
        </div>
      </div>
    </footer>
  );
};
