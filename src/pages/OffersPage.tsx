import { useState } from 'react';
import { ProductCard } from '../entities/catalog/product/ui/ProductCard';
import { Header } from '../widgets/header/ui/Header';
import { Footer } from '../widgets/footer/ui/Footer';
import { useGetProductsPaginatedQuery } from '../entities/catalog/product/api/productApi';

export const OffersPage = () => {
  const [page, setPage] = useState(1);
  const limit = 12; // 12 items per page looks good for a 4-column grid

  const { data, isLoading } = useGetProductsPaginatedQuery({ 
    hasPromotion: true,
    page,
    limit
  });

  const products = data?.products || [];
  const meta = data?.meta as { totalPages?: number } | undefined;
  const totalPages = meta?.totalPages || 1;

  const handleNextPage = () => {
    if (page < totalPages) setPage(page + 1);
  };

  const handlePrevPage = () => {
    if (page > 1) setPage(page - 1);
  };

  return (
    <>
      <Header />
      <main className="pt-32 pb-24 max-w-[1920px] mx-auto px-12 min-h-screen">
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="material-symbols-outlined text-6xl text-[#ff3523] mb-4">local_fire_department</span>
          <h1 className="font-serif text-5xl tracking-tight text-primary uppercase">OFERTAS Y LIQUIDACIONES</h1>
          <p className="text-secondary mt-4 max-w-2xl text-sm font-medium">
            Descubre los mejores precios en nuestras prendas seleccionadas. ¡Aprovecha antes de que se agoten!
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <span className="text-[#476083] font-bold tracking-widest uppercase">CARGANDO OFERTAS...</span>
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col justify-center items-center py-20 text-center">
            <span className="material-symbols-outlined text-6xl text-outline mb-4">sentiment_dissatisfied</span>
            <p className="text-secondary font-bold tracking-widest uppercase text-sm">NO HAY OFERTAS DISPONIBLES</p>
            <p className="text-xs text-secondary/70 mt-2">Vuelve pronto para nuevas promociones.</p>
          </div>
        ) : (
          <div className="flex flex-col space-y-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-4 mt-8">
                <button 
                  onClick={handlePrevPage}
                  disabled={page === 1}
                  className="px-6 py-2 border border-outline text-primary font-bold uppercase tracking-widest disabled:opacity-50 hover:bg-surface-container transition-colors"
                >
                  Anterior
                </button>
                <span className="text-sm font-medium text-secondary">
                  Página {page} de {totalPages}
                </span>
                <button 
                  onClick={handleNextPage}
                  disabled={page === totalPages}
                  className="px-6 py-2 border border-outline text-primary font-bold uppercase tracking-widest disabled:opacity-50 hover:bg-surface-container transition-colors"
                >
                  Siguiente
                </button>
              </div>
            )}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
};
