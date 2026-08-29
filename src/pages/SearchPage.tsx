import { Header } from '../widgets/header/ui/Header';
import { Footer } from '../widgets/footer/ui/Footer';
import { ProductCard } from '../entities/catalog/product/ui/ProductCard';
import { useGetProductsQuery } from '../entities/catalog/product/api/productApi';
import type { Product } from '../entities/catalog/product/model/types';
import { useSearchParams } from 'react-router-dom';

export const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('q') || '';

  const { data: rawProducts = [], isLoading } = useGetProductsQuery({ 
    name: searchQuery || undefined,
  });

  const { data: recommendedProducts = [] } = useGetProductsQuery({
    catalogId: 1, 
  });

  const products = [...rawProducts].sort((a, b) => {
    const getPrice = (p: Product) => {
      if (!p.variants || p.variants.length === 0) return 0;
      return Math.min(...p.variants.map(v => v.sellingPrice));
    };
    return getPrice(a) - getPrice(b);
  });

  return (
    <>
      <Header />
      <main className="pt-32 pb-24 max-w-[1440px] mx-auto px-6 md:px-12 min-h-screen overflow-hidden">
        <div className="flex flex-col mb-12">
          {products.length > 0 && !isLoading ? (
            <div className="flex justify-between items-end mb-8 border-b border-outline-variant/30 pb-4">
              <h1 className="serif-display text-3xl md:text-4xl text-on-surface uppercase break-words w-full">
                RESULTADOS PARA: "{searchQuery}"
              </h1>
            </div>
          ) : null}

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 animate-pulse mt-8">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="bg-surface-container-high h-[400px] rounded-lg"></div>
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <h2 className="font-serif text-2xl md:text-4xl text-on-surface uppercase mb-4 break-words">
                NO ENCONTRAMOS RESULTADOS PARA: <br />
                <span className="text-primary italic break-words">{searchQuery || 'TU BÚSQUEDA'}</span>
              </h2>
              <p className="text-secondary text-sm md:text-base mb-16">
                Intenta con otras palabras.
              </p>
              
              <div className="w-full mt-12 text-left">
                <h3 className="font-serif text-xl tracking-tight text-on-surface uppercase mb-8 border-b border-outline-variant/30 pb-4">
                  TE RECOMENDAMOS
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                  {recommendedProducts.slice(0, 8).map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
};
