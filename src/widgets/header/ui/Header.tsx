import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useGetCategoriesQuery } from '../../../entities/category/api/categoryApi';

export const Header: React.FC = () => {
  const { data: categories = [], isLoading } = useGetCategoriesQuery();
  const location = useLocation();

  return (
    <header className="fixed top-0 w-full z-50 bg-[#f9f9f9]/80 backdrop-blur-md dark:bg-slate-950/80">
      <div className="flex justify-between items-center w-full px-12 py-6 max-w-[1920px] mx-auto">
        <Link to="/" className="text-3xl font-serif tracking-tighter text-[#160000] dark:text-white uppercase">
          LUYO CAMPOS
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
            categories.map((category) => {
              // Assuming slugs match the requested static routes e.g. 'moda-y-textil'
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
            })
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
          <Link to="/login" className="text-[#476083] dark:text-slate-300 hover:opacity-80 transition-opacity flex">
            <span className="material-symbols-outlined">person</span>
          </Link>
          <button className="text-[#476083] dark:text-slate-300 hover:opacity-80 transition-opacity">
            <span className="material-symbols-outlined">shopping_bag</span>
          </button>
        </div>
      </div>
    </header>
  );
};
