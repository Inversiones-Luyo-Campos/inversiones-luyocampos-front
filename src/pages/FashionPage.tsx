import { FashionSidebarFilters } from '../widgets/filters/ui/FashionSidebarFilters';
import { ProductCard } from '../entities/catalog/product/ui/ProductCard';
import { Header } from '../widgets/header/ui/Header';
import { Footer } from '../widgets/footer/ui/Footer';
import { useGetProductsQuery } from '../entities/catalog/product/api/productApi';
import { useState } from 'react';

export const FashionPage = () => {
  const [selectedBrands, setSelectedBrands] = useState<number[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');

  const { data: products = [], isLoading } = useGetProductsQuery({ 
    catalogId: 1,
    size: selectedSize || undefined,
    color: selectedColor || undefined,
    categoryId: selectedCategories.length === 1 ? selectedCategories[0] : undefined,
    brandId: selectedBrands.length === 1 ? selectedBrands[0] : undefined,
  });

  return (
    <>
      <Header />
      <main className="pt-32 pb-24 max-w-[1920px] mx-auto px-12">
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
                  <ProductCard key={product.id} product={product} />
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
      <Footer />
    </>
  );
};
