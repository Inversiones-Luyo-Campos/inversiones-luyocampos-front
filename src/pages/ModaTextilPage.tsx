import React from 'react';
import { ModaSidebarFilters } from '../widgets/filters/ui/ModaSidebarFilters';
import { ModaProductCard } from '../entities/product/ui/ModaProductCard';
import { Header } from '../widgets/header/ui/Header';
import { useGetProductsQuery } from '../entities/product/api/productApi';

export const ModaTextilPage: React.FC = () => {
  const { data: products = [], isLoading } = useGetProductsQuery();

  return (
    <>
      <Header />
      <main className="pt-32 pb-24 max-w-[1920px] mx-auto px-12">
        <div className="flex flex-col md:flex-row gap-16">
          <ModaSidebarFilters />

          <div className="w-full md:w-3/4">
            <div className="flex justify-between items-baseline mb-12">
              <h1 className="font-serif text-5xl tracking-tight text-primary">CATÁLOGO DE ROPA</h1>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-on-surface-variant uppercase tracking-tighter">Ordenar por:</span>
                <select className="bg-transparent border-none text-sm font-medium focus:ring-0 cursor-pointer text-secondary">
                  <option>Destacados</option>
                  <option>Precio: Menor a Mayor</option>
                  <option>Precio: Mayor a Menor</option>
                  <option>Novedades</option>
                </select>
              </div>
            </div>

            {isLoading ? (
              <div className="flex justify-center items-center py-20">
                <span className="text-[#476083] font-bold tracking-widest">CARGANDO PRODUCTOS...</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                {products.map((product) => (
                  <ModaProductCard key={product.id} product={product} />
                ))}
              </div>
            )}

            <div className="mt-24 flex justify-center items-center gap-4">
              <button className="w-10 h-10 flex items-center justify-center border border-outline-variant hover:border-primary transition-colors"><span className="material-symbols-outlined">chevron_left</span></button>
              <button className="w-10 h-10 flex items-center justify-center bg-primary text-white font-bold text-sm">1</button>
              <button className="w-10 h-10 flex items-center justify-center border border-outline-variant hover:border-primary transition-colors text-sm font-medium">2</button>
              <button className="w-10 h-10 flex items-center justify-center border border-outline-variant hover:border-primary transition-colors text-sm font-medium">3</button>
              <button className="w-10 h-10 flex items-center justify-center border border-outline-variant hover:border-primary transition-colors"><span className="material-symbols-outlined">chevron_right</span></button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};
