import { useParams, Link } from 'react-router-dom';
import { ProductDetailWidget } from '@/widgets/product-detail/ui/ProductDetailWidget';
import { useProductDetail } from '../model/useProductDetail';
import { Header } from '@/widgets/header/ui/Header';
import { Footer } from '@/widgets/footer/ui/Footer';

export const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { product, relatedProducts, isLoading, hasError } = useProductDetail(id);

  if (isLoading) {
    return (
      <>
        <Header />
        <main className="pt-32 pb-24 max-w-[1440px] mx-auto px-4 md:px-12 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-6">
            <div className="aspect-[4/5] bg-surface-container-high animate-pulse rounded-lg w-full"></div>
            <div className="grid grid-cols-4 gap-4">
              <div className="aspect-square bg-surface-container-high animate-pulse rounded"></div>
              <div className="aspect-square bg-surface-container-high animate-pulse rounded"></div>
              <div className="aspect-square bg-surface-container-high animate-pulse rounded"></div>
              <div className="aspect-square bg-surface-container-high animate-pulse rounded"></div>
            </div>
          </div>
          <div className="flex flex-col space-y-8">
            <div>
              <div className="h-4 bg-surface-container-high animate-pulse rounded w-32 mb-4"></div>
              <div className="h-12 bg-surface-container-high animate-pulse rounded w-3/4"></div>
              <div className="h-8 bg-surface-container-high animate-pulse rounded w-24 mt-6"></div>
            </div>
            <div className="space-y-4 pt-6 border-t border-outline-variant/20">
              <div className="h-20 bg-surface-container-high animate-pulse rounded w-full"></div>
              <div className="h-12 bg-surface-container-high animate-pulse rounded w-full mt-4"></div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
    );
  }

  if (hasError || !product) {
    return (
      <>
        <Header />
        <main className="pt-32 pb-24 max-w-[1440px] mx-auto px-4 md:px-12 flex flex-col items-center justify-center text-center overflow-hidden">
        <span className="material-symbols-outlined text-6xl text-error mb-4">
          error
        </span>
        <h1 className="text-3xl font-serif font-bold text-primary mb-2">
          Producto no encontrado
        </h1>
        <p className="text-secondary">
          Lo sentimos, el artículo que buscas no existe o ha sido retirado.
        </p>
        <Link to="/" className="mt-8 px-8 py-3 bg-primary text-white font-bold tracking-widest text-sm hover:opacity-90 transition-opacity">
          VOLVER A LA TIENDA
        </Link>
      </main>
      <Footer />
    </>
    );
  }

  return (
    <>
      <Header />
      <main className="pt-32 pb-24 overflow-hidden">
        <ProductDetailWidget product={product} relatedProducts={relatedProducts} />
      </main>
      <Footer />
    </>
  );
};
