import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useGetCatalogsQuery } from '../../../entities/catalog/catalogs/api/catalogApi';
import logoUrl from '../../../assets/logoluyo.webp';

import { useSelector } from 'react-redux';
import { RootState } from '../../../app/store';

export const Header = () => {
  const { data: catalogs = [], isLoading } = useGetCatalogsQuery();
  const { items } = useSelector((state: RootState) => state.cart);
  const totalItems = items.reduce((total, item) => total + item.quantity, 0);
  const navigate = useNavigate();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearchOpen(false);
      navigate(`/buscar?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const isLoggedIn = !!sessionStorage.getItem('access_token');

  const visibleCategories = catalogs.slice(0, 4);
  const extraCategories = catalogs.slice(4);

  return (
    <>
    <header className="fixed top-0 w-full z-50 bg-[#f9f9f9]/80 backdrop-blur-md dark:bg-slate-950/80">
      <div className="flex justify-between items-center w-full px-6 md:px-12 py-6 max-w-[1920px] mx-auto">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden text-[#476083] dark:text-slate-300 hover:opacity-80 transition-opacity"
          >
            <span className="material-symbols-outlined text-2xl">menu</span>
          </button>
          <Link to="/" className="flex items-center gap-2 md:gap-4 text-2xl md:text-3xl font-serif tracking-tighter text-[#160000] dark:text-white uppercase">
            <img src={logoUrl} alt="Luyo Campos Logo" className="h-8 md:h-10 w-auto object-contain" />
            <span className="hidden sm:inline">LUYO CAMPOS</span>
          </Link>
        </div>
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
          {isSearchOpen ? (
            <form onSubmit={handleSearch} className="flex items-center gap-2 bg-surface-container-low px-3 py-1 rounded-full animate-fade-in border border-outline-variant">
              <span className="material-symbols-outlined text-secondary text-sm">search</span>
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar prendas..."
                className="bg-transparent border-none focus:ring-0 text-sm p-1 w-32 md:w-48 text-on-surface placeholder:text-outline-variant font-body"
              />
              <button type="button" onClick={() => setIsSearchOpen(false)} className="text-secondary hover:text-on-surface">
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            </form>
          ) : (
            <button onClick={() => setIsSearchOpen(true)} className="text-[#476083] dark:text-slate-300 hover:opacity-80 transition-opacity">
              <span className="material-symbols-outlined">search</span>
            </button>
          )}
          <Link 
            to="/profile" 
            className={`transition-opacity flex ${location.pathname.startsWith('/profile') ? 'text-[#ff3523]' : 'text-[#476083] dark:text-slate-300 hover:opacity-80'}`}
          >
            <span className="material-symbols-outlined" style={location.pathname.startsWith('/profile') ? { fontVariationSettings: "'FILL' 1" } : {}}>person</span>
          </Link>
          {isLoggedIn && (
            <Link 
              to="/carrito" 
              className={`transition-opacity flex relative ${location.pathname === '/carrito' || location.pathname.startsWith('/checkout') ? 'text-[#ff3523]' : 'text-[#476083] dark:text-slate-300 hover:opacity-80'}`}
            >
              <span className="material-symbols-outlined" style={(location.pathname === '/carrito' || location.pathname.startsWith('/checkout')) ? { fontVariationSettings: "'FILL' 1" } : {}}>shopping_cart</span>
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

      {/* Side Drawer for Mobile */}
      {isMobileMenuOpen && (
        <div className="md:hidden">
          <div 
            className="fixed inset-0 bg-black/50 z-[100] backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="fixed top-0 left-0 h-full w-4/5 max-w-[300px] bg-white dark:bg-slate-950 z-[101] shadow-2xl flex flex-col transform transition-transform duration-300">
            <div className="p-6 border-b border-outline-variant flex justify-between items-center">
              <span className="font-serif tracking-tighter text-lg font-bold text-primary">LUYO CAMPOS</span>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <span className="material-symbols-outlined text-secondary hover:text-primary">close</span>
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto py-4 flex flex-col">
              <Link 
                to="/" 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`px-6 py-4 border-b border-outline-variant/30 font-medium uppercase ${location.pathname === '/' ? 'text-primary font-bold' : 'text-secondary hover:text-primary'}`}
              >
                INICIO
              </Link>
              
              {!isLoading && catalogs.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/${cat.slug}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-6 py-4 border-b border-outline-variant/30 font-medium uppercase ${location.pathname === `/${cat.slug}` ? 'text-primary font-bold' : 'text-secondary hover:text-primary'}`}
                >
                  {cat.name}
                </Link>
              ))}
              
              <Link 
                to="/ofertas" 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`px-6 py-4 border-b border-outline-variant/30 font-medium uppercase ${location.pathname === '/ofertas' ? 'text-primary font-bold' : 'text-secondary hover:text-primary'}`}
              >
                OFERTAS
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
