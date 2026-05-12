import React from 'react';
import { NovedadesSidebarFilters } from '../widgets/filters/ui/NovedadesSidebarFilters';
import { NovedadesProductCard } from '../entities/product/ui/NovedadesProductCard';
import { Header } from '../widgets/header/ui/Header';
import { useGetProductsQuery } from '../entities/product/api/productApi';

export const NovedadesPage: React.FC = () => {
  const { data: products = [], isLoading } = useGetProductsQuery();

  return (
    <>
      <Header />
      <main className="max-w-[1440px] mx-auto flex gap-0 min-h-screen pt-28">
        <NovedadesSidebarFilters />

        <section className="flex-1 p-12 bg-white">
          <div className="flex justify-between items-end mb-12 border-b border-surface-container pb-6">
            <div>
              <span className="text-[10px] font-bold text-secondary uppercase tracking-[0.3em]">Exclusivo</span>
              <h1 className="text-4xl font-bold tracking-tighter uppercase mt-2 font-['Space_Grotesk']">CATÁLOGO DE NOVEDADES</h1>
            </div>
            <div className="text-[10px] font-medium text-outline uppercase tracking-widest">
              Mostrando {products.length} productos
            </div>
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <span className="text-[#001F3F] font-bold tracking-widest uppercase">CARGANDO PRODUCTOS...</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {products.map((product) => (
                <NovedadesProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  );
};
