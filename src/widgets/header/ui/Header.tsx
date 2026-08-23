import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useGetCatalogsQuery } from '../../../entities/catalog/catalogs/api/catalogApi';
import logoUrl from '../../../assets/logoluyo.webp';

import { useSelector } from 'react-redux';
import { RootState } from '../../../app/store';

export const Header = () => {
  const { data: catalogs = [], isLoading } = useGetCatalogsQuery();
  const { items } = useSelector((state: RootState) => state.cart);
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const isLoggedIn = !!sessionStorage.getItem('access_token');

  const visibleCategories = catalogs.slice(0, 4);
  const extraCategories = catalogs.slice(4);

  return (
    <header className="fixed top-0 w-full z-50 bg-[#f9f9f9]/80 backdrop-blur-md dark:bg-slate-950/80">
      <div className="flex justify-between items-center w-full px-12 py-6 max-w-[1920px] mx-auto">
        <Link to="/" className="flex items-center gap-4 text-3xl font-serif tracking-tighter text-[#160000] dark:text-white uppercase">
          <img src={logoUrl} alt="Luyo Campos Logo" className="h-10 w-auto object-contain" />
          <span>LUYO CAMPOS</span>
        </Link>
        <nav className="hidden md:flex gap-8 items-center">
          <Link 
            to="/" 
            className={`transition-colors hover:opacity-80 font-medium ${location.pathname === '/' ? 'text-[#476083] dark:text-slate-200 border-b-2 border-[#476083] pb-1 font-bold' : 'text-[#476083]/70 dark:text-slate-400'}`}
          >
            INICIO
          </Link>
          
          {isLoading ? (
            <span className="text-[#476083]/70 text-sm">Cargando...</span>
          ) : (
            <>
              {visibleCategories.map((category) => {
                const path = `/${category.slug}`;
                const isActive = location.pathname === path;
                
                return (
                  <Link
                    key={category.id}
                    to={path}
                    className={`uppercase transition-colors hover:opacity-80 ${isActive ? 'text-[#476083] dark:text-slate-200 border-b-2 border-[#476083] pb-1 font-bold' : 'text-[#476083]/70 dark:text-slate-400 font-medium'}`}
                  >
                    {category.name}
                  </Link>
                );
              })}
              
              {extraCategories.length > 0 && (
                <div 
                  className="relative group"
                  onMouseEnter={() => setIsMenuOpen(true)}
                  onMouseLeave={() => setIsMenuOpen(false)}
                >
                  <button className="flex items-center gap-1 uppercase transition-colors hover:opacity-80 text-[#476083]/70 dark:text-slate-400 font-medium">
                    MÁS <span className="material-symbols-outlined text-sm">expand_more</span>
                  </button>
                  
                  {isMenuOpen && (
                    <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-outline-variant shadow-lg py-2 flex flex-col gap-1 z-50">
                      {extraCategories.map((cat) => (
                        <Link
                          key={cat.id}
                          to={`/${cat.slug}`}
                          className="px-4 py-2 hover:bg-surface-container-low transition-colors uppercase text-[#476083] text-sm font-medium"
                        >
                          {cat.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </>
          )}

          <Link 
            to="/ofertas" 
            className={`transition-colors hover:opacity-80 font-medium uppercase ${location.pathname === '/ofertas' ? 'text-[#476083] dark:text-slate-200 border-b-2 border-[#476083] pb-1 font-bold' : 'text-[#476083]/70 dark:text-slate-400'}`}
          >
            OFERTAS
          </Link>
        </nav>
        <div className="flex items-center gap-6">
          <button className="text-[#476083] dark:text-slate-300 hover:opacity-80 transition-opacity">
            <span className="material-symbols-outlined">search</span>
          </button>
          <Link to="/profile" className="text-[#476083] dark:text-slate-300 hover:opacity-80 transition-opacity flex">
            <span className="material-symbols-outlined">person</span>
          </Link>
          {isLoggedIn && (
            <Link to="/carrito" className="text-[#ff3523] hover:opacity-80 transition-opacity flex relative">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>shopping_cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-on-primary-container text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
