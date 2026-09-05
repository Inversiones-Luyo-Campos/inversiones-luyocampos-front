import { ProductCard } from '../entities/catalog/product/ui/ProductCard';
import { Header } from '../widgets/header/ui/Header';
import { Footer } from '../widgets/footer/ui/Footer';
import { useGetProductsQuery } from '../entities/catalog/product/api/productApi';

export const OffersPage = () => {
  const { data: products = [], isLoading } = useGetProductsQuery({ hasPromotion: true });

  // Fallback visual por si el backend aún no filtra, aseguramos mostrar solo los que tienen promoción
  const discountedProducts = products.filter((product) => 
    product.variants.some((v) => v.discountedPrice || v.activePromotionName)
  );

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
        ) : discountedProducts.length === 0 ? (
          <div className="flex flex-col justify-center items-center py-20 text-center">
            <span className="material-symbols-outlined text-6xl text-outline mb-4">sentiment_dissatisfied</span>
            <p className="text-secondary font-bold tracking-widest uppercase text-sm">NO HAY OFERTAS DISPONIBLES</p>
            <p className="text-xs text-secondary/70 mt-2">Vuelve pronto para nuevas promociones.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {discountedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
};
