import { ArrivalsSidebarFilters } from '../widgets/filters/ui/ArrivalsSidebarFilters';
import { ProductCard } from '../entities/catalog/product/ui/ProductCard';
import { Header } from '../widgets/header/ui/Header';
import { Footer } from '../widgets/footer/ui/Footer';
import { useGetProductsQuery } from '../entities/catalog/product/api/productApi';
import { useState } from 'react';

export const ArrivalsPage = () => {
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
  const [minPrice, setMinPrice] = useState<number | undefined>();
  const [maxPrice, setMaxPrice] = useState<number | undefined>();

  const { data: products = [], isLoading } = useGetProductsQuery({ 
    catalogId: 2,
    categoryId: selectedCategories.length === 1 ? selectedCategories[0] : undefined,
    minPrice,
    maxPrice
  });

  return (
    <>
      <Header />
      <main className="max-w-[1440px] mx-auto flex gap-0 min-h-screen pt-28">
        <ArrivalsSidebarFilters 
          selectedCategories={selectedCategories}
          onCategoryChange={(categoryId) => {
            setSelectedCategories(prev => 
              prev.includes(categoryId) ? prev.filter(id => id !== categoryId) : [...prev, categoryId]
            );
          }}
          minPrice={minPrice}
          onMinPriceChange={setMinPrice}
          maxPrice={maxPrice}
          onMaxPriceChange={setMaxPrice}
        />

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
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
};
