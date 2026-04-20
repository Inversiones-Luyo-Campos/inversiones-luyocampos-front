import React from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiUser, FiShoppingBag } from 'react-icons/fi';

export const Header: React.FC = () => {
  return (
    <header className="fixed top-0 z-50 w-full bg-[#f9f9f9]/90 backdrop-blur-md">
      <nav className="flex items-center justify-between w-full px-12 py-5 mx-auto max-w-[1920px]">
        <div className="flex w-1/3 justify-start items-center gap-3">
          <img 
            src="/src/shared/assets/logo.png" 
            alt="Logo" 
            className="h-8 w-auto object-contain" 
            onError={(e) => e.currentTarget.style.display = 'none'} 
          />
          <Link to="/" className="text-[24px] lg:text-[26px] tracking-[-0.02em] text-[#160000] uppercase font-serif font-bold">
            LUYO CAMPOS
          </Link>
        </div>

        <div className="hidden w-1/3 lg:flex justify-center items-center space-x-6 xl:space-x-8">
          <Link to="/" className="text-[#ff3523] font-bold text-[10px] xl:text-[11px] tracking-widest uppercase border-b-2 border-[#ff3523] pb-1">
            INICIO
          </Link>
          <Link to="/moda-textil" className="text-[#476083] font-medium hover:text-[#ff3523] transition-colors duration-300 text-[10px] xl:text-[11px] tracking-widest uppercase pb-1">
            MODA Y TEXTIL
          </Link>
          <Link to="/novedades" className="text-[#476083] font-medium hover:text-[#ff3523] transition-colors duration-300 text-[10px] xl:text-[11px] tracking-widest uppercase pb-1">
            NOVEDADES E IMPORTACIONES
          </Link>
          <Link to="/ofertas" className="text-[#476083] font-medium hover:text-[#ff3523] transition-colors duration-300 text-[10px] xl:text-[11px] tracking-widest uppercase pb-1">
            OFERTAS
          </Link>
        </div>

        <div className="flex w-1/3 items-center justify-end space-x-6 xl:space-x-8">
          <button className="text-[#476083] hover:text-[#ff3523] transition-colors duration-300 relative group">
            <FiSearch size={22} strokeWidth={1.5} />
          </button>
          
          <Link to="/login" className="text-[#476083] hover:text-[#ff3523] transition-colors duration-300 relative group">
            <FiUser size={22} strokeWidth={1.5} />
          </Link>
          
          <button className="relative text-[#476083] hover:text-[#ff3523] transition-colors duration-300 group">
            <FiShoppingBag size={22} strokeWidth={1.5} />
            <span className="absolute -top-[5px] -right-[6px] flex h-[16px] w-[16px] items-center justify-center rounded-full bg-[#ff3523] text-[9px] font-bold text-white shadow-sm ring-[3px] ring-[#f9f9f9] group-hover:ring-white transition-all">
              0
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
};
