import { ArrivalsSidebarFilters } from '../widgets/filters/ui/ArrivalsSidebarFilters';
import { ProductCard } from '../entities/catalog/product/ui/ProductCard';
import { Header } from '../widgets/header/ui/Header';
import { Footer } from '../widgets/footer/ui/Footer';
import { useGetProductsQuery } from '../entities/catalog/product/api/productApi';
import type { Product, ProductVariant } from '../entities/catalog/product/model/types';
import { useState } from 'react';

export const ArrivalsPage = () => {
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
  const [minPrice, setMinPrice] = useState<number | undefined>();
  const [maxPrice, setMaxPrice] = useState<number | undefined>();
  const [selectedSort, setSelectedSort] = useState<string>('Destacados');

  const { data: rawProducts = [], isLoading } = useGetProductsQuery({ 
    catalogId: 2,
    categoryId: selectedCategories.length > 0 ? selectedCategories.join(',') : undefined,
    minPrice,
    maxPrice,
  });

  const products = [...rawProducts].sort((a, b) => {
    const getPrice = (p: Product) => {
      if (!p.variants || p.variants.length === 0) return 0;
      return Math.min(...p.variants.map((v: ProductVariant) => Number(v.sellingPrice) || 0));
    };

    if (selectedSort === 'price_asc') {
      return getPrice(a) - getPrice(b);
    }
    if (selectedSort === 'price_desc') {
      return getPrice(b) - getPrice(a);
    }
    if (selectedSort === 'newest') {
      return b.id - a.id;
    }
    return 0; // Destacados
  });

  return (
    <>
      <Header />
      <main className="max-w-[1440px] mx-auto flex flex-col md:flex-row gap-0 min-h-screen pt-28">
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

        <section className="flex-1 p-6 md:p-12 bg-white w-full">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-4 mb-12 border-b border-surface-container pb-6">
            <div>
              <span className="text-[10px] font-bold text-secondary uppercase tracking-[0.3em]">Exclusivo</span>
              <h1 className="text-4xl font-bold tracking-tighter uppercase mt-2 font-['Space_Grotesk']">CATÁLOGO DE NOVEDADES</h1>
            </div>
            <select 
              className="bg-transparent border-none text-sm font-medium focus:ring-0 cursor-pointer text-secondary"
              value={selectedSort}
              onChange={(e) => setSelectedSort(e.target.value)}
            >
              <option value="Destacados">Destacados</option>
              <option value="price_asc">Precio: Menor a Mayor</option>
              <option value="price_desc">Precio: Mayor a Menor</option>
              <option value="newest">Novedades</option>
            </select>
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
