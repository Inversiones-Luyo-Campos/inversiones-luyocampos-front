import { FashionSidebarFilters } from '../widgets/filters/ui/FashionSidebarFilters';
import { ProductCard } from '../entities/catalog/product/ui/ProductCard';
import { Header } from '../widgets/header/ui/Header';
import { Footer } from '../widgets/footer/ui/Footer';
import { useGetProductsQuery } from '../entities/catalog/product/api/productApi';
import { useGetCatalogsQuery } from '../entities/catalog/catalogs/api/catalogApi';
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import type { Product, Variant } from '../entities/catalog/product/model/types';

export const FashionPage = () => {
  const { slug } = useParams();
  const { data: catalogs = [] } = useGetCatalogsQuery();
  
  // Si no hay slug, asume que es la página estática o el primer catálogo
  const currentCatalog = slug 
    ? catalogs.find(c => c.slug === slug) 
    : catalogs[0];
  
  const catalogId = currentCatalog?.id || 1;

  const [selectedBrands, setSelectedBrands] = useState<number[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSort, setSelectedSort] = useState<string>('Destacados');

  const { data: rawProducts = [], isLoading } = useGetProductsQuery({ 
    catalogId,
    size: selectedSize || undefined,
    color: selectedColor || undefined,
    categoryId: selectedCategories.length > 0 ? selectedCategories.join(',') : undefined,
    brandId: selectedBrands.length > 0 ? selectedBrands.join(',') : undefined,
  });

  const products = [...rawProducts].sort((a, b) => {
    const getPrice = (p: Product) => {
      if (!p.variants || p.variants.length === 0) return 0;
      return Math.min(...p.variants.map((v: Variant) => Number(v.sellingPrice) || 0));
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
      <main className="pt-32 pb-24 max-w-[1920px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row gap-16">
          <FashionSidebarFilters 
            selectedBrands={selectedBrands} 
            onBrandChange={(brandId) => {
              setSelectedBrands(prev => 
                prev.includes(brandId) ? prev.filter(id => id !== brandId) : [...prev, brandId]
              );
            }} 
            selectedCategories={selectedCategories}
            onCategoryChange={(categoryId) => {
              setSelectedCategories(prev => 
                prev.includes(categoryId) ? prev.filter(id => id !== categoryId) : [...prev, categoryId]
              );
            }}
            selectedSize={selectedSize}
            onSizeChange={setSelectedSize}
            selectedColor={selectedColor}
            onColorChange={setSelectedColor}
          />

          <div className="w-full md:w-3/4">
            <div className="flex flex-col xl:flex-row justify-between items-start xl:items-baseline gap-4 mb-12">
              <h1 className="font-serif text-3xl lg:text-5xl tracking-tight text-primary uppercase">
                {currentCatalog?.name || 'CATÁLOGO DE ROPA'}
              </h1>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-on-surface-variant uppercase tracking-tighter">Ordenar por:</span>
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
            </div>

            {isLoading ? (
              <div className="flex justify-center items-center py-20">
                <span className="text-[#476083] font-bold tracking-widest">CARGANDO PRODUCTOS...</span>
              </div>
            ) : products.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                  {products.slice(0, 9).map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
                {products.length > 9 && (
                  <div className="mt-24 flex justify-center items-center gap-4">
                    <button className="w-10 h-10 flex items-center justify-center border border-outline-variant hover:border-primary transition-colors"><span className="material-symbols-outlined">chevron_left</span></button>
                    <button className="w-10 h-10 flex items-center justify-center bg-primary text-white font-bold text-sm">1</button>
                    <button className="w-10 h-10 flex items-center justify-center border border-outline-variant hover:border-primary transition-colors text-sm font-medium">2</button>
                    <button className="w-10 h-10 flex items-center justify-center border border-outline-variant hover:border-primary transition-colors text-sm font-medium">3</button>
                    <button className="w-10 h-10 flex items-center justify-center border border-outline-variant hover:border-primary transition-colors"><span className="material-symbols-outlined">chevron_right</span></button>
                  </div>
                )}
              </>
            ) : (
              <div className="flex justify-center items-center py-20">
                <span className="text-secondary text-sm">No se encontraron prendas con esos filtros.</span>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};
