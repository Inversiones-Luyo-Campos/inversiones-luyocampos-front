import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '@/app/store';
import { addItem } from '@/features/cart/model/cartSlice';
import { useAddToCartMutation } from '@/entities/sales/cart/api/cartApi';
import type { Product, Variant } from '@/entities/product/model/types';
import { ProductGallery } from '@/entities/product/ui/ProductGallery';
import { ProductInfo } from '@/entities/product/ui/ProductInfo';
import { ProductVariantSelector } from '@/features/product-variants/ui/ProductVariantSelector';
import { ProductReviews } from './ProductReviews';
import { useNavigate } from 'react-router-dom';

interface ProductDetailWidgetProps {
  product: Product;
  relatedProducts: Product[];
}

export const ProductDetailWidget = ({
  product,
  relatedProducts,
}: ProductDetailWidgetProps) => {
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const dispatch = useDispatch();
  const sessionId = useSelector((state: RootState) => state.cart.sessionId);
  const [addToCart, { isLoading }] = useAddToCartMutation();
  const navigate = useNavigate();

  const handleAddToCart = async () => {
    if (!selectedVariant) return;
    setError(null);

    const token = sessionStorage.getItem('access_token');
    if (!token) {
      navigate('/login');
      return;
    }

    try {
      await addToCart({
        sessionId,
        variantSku: selectedVariant.sku,
        quantity,
        unitPrice: selectedVariant.sellingPrice,
        productId: Number(product.id),
      }).unwrap();

      dispatch(
        addItem({
          productId: Number(product.id),
          variantSku: selectedVariant.sku,
          name: product.name,
          price: selectedVariant.sellingPrice,
          quantity,
          imageUrl: product.imageUrls[0] || selectedVariant.imageUrl || '',
        })
      );
      
      setQuantity(1);
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 2000);
    } catch (err) {
      let errorMessage = 'Ocurrió un error al agregar el producto al carrito. Por favor intenta de nuevo.';
      if (err && typeof err === 'object' && 'data' in err) {
        const errorData = err.data as { message?: string };
        if (errorData?.message) {
          errorMessage = errorData.message;
        }
      }
      setError(errorMessage);
    }
  };

  const displayPrice = selectedVariant
    ? selectedVariant.sellingPrice
    : product.variants?.length > 0 
      ? (product.variants.find(v => v.discountedPrice)?.sellingPrice || Math.min(...product.variants.map((v) => v.sellingPrice)))
      : 0;

  const displayDiscountedPrice = selectedVariant
    ? selectedVariant.discountedPrice
    : product.variants?.length > 0
      ? (product.variants.find(v => v.discountedPrice)?.discountedPrice || null)
      : null;

  const activePromotionName = selectedVariant
    ? selectedVariant.activePromotionName
    : product.variants?.length > 0
      ? (product.variants.find(v => v.activePromotionName)?.activePromotionName || null)
      : null;

  return (
    <>
      <section className="max-w-[1440px] mx-auto px-12 mb-8">
        <nav className="flex items-center text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-4">
          <button 
            onClick={() => window.history.back()} 
            className="flex items-center gap-2 hover:text-primary transition-colors py-2"
          >
            <span className="material-symbols-outlined text-[14px]">arrow_back</span>
            VOLVER AL CATÁLOGO
          </button>
        </nav>
      </section>

      <section className="max-w-[1440px] mx-auto px-12 grid grid-cols-1 lg:grid-cols-2 gap-20">
        <ProductGallery imageUrls={product.imageUrls || []} />

        <div className="flex flex-col space-y-8 sticky top-32 h-fit">
          <ProductInfo
            name={product.name}
            code={product.id.toString().substring(0, 8)}
            sourceSheet={product.category || 'CATÁLOGO'}
            basePrice={displayPrice}
            discountedPrice={displayDiscountedPrice}
            activePromotionName={activePromotionName}
          />

          <div className="space-y-4 pt-6 border-t border-outline-variant/20">
            <p className="text-secondary text-sm leading-relaxed">
              <span className="font-bold text-primary">Descripción: </span>
              {product.description || 'Sin descripción detallada.'}
            </p>

            <ProductVariantSelector
              variants={product.variants || []}
              onVariantChange={setSelectedVariant}
            />

            <div className="pt-8 space-y-6">
              <div className="flex items-center gap-6">
                <div className="flex items-center border border-outline-variant w-fit">
                  <button disabled={!selectedVariant || selectedVariant.stock === 0} onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-3 hover:bg-surface-container-low disabled:opacity-50">-</button>
                  <span className="px-6 py-3 font-medium border-x border-outline-variant">
                    {quantity}
                  </span>
                  <button disabled={!selectedVariant || selectedVariant.stock === 0 || quantity >= selectedVariant.stock} onClick={() => setQuantity(selectedVariant ? Math.min(selectedVariant.stock, quantity + 1) : quantity + 1)} className="px-4 py-3 hover:bg-surface-container-low disabled:opacity-50">+</button>
                </div>
                <span className="text-xs text-secondary italic">
                  Estado:{' '}
                  {selectedVariant
                    ? selectedVariant.stock > 0
                      ? 'Disponible en stock'
                      : 'Agotado'
                    : 'Seleccione opciones'}
                </span>
              </div>
              <button
                disabled={!selectedVariant || selectedVariant.stock === 0 || isLoading}
                onClick={handleAddToCart}
                className={`w-full text-white py-5 rounded-none font-bold tracking-[0.15em] transition-colors active:scale-[0.98] duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 ${
                  isAdded 
                    ? 'bg-green-600 hover:bg-green-700' 
                    : 'bg-[#ff3523] hover:opacity-90 hover:bg-on-secondary-fixed'
                }`}
              >
                {!selectedVariant 
                  ? 'SELECCIONE UNA OPCIÓN' 
                  : selectedVariant.stock === 0 
                    ? 'AGOTADO' 
                    : isLoading 
                      ? 'AGREGANDO...' 
                      : isAdded 
                        ? '¡AGREGADO AL CARRITO!' 
                        : 'AGREGAR AL CARRITO'}
              </button>
              {error && (
                <p className="text-red-500 text-sm font-medium text-center mt-2">
                  {error}
                </p>
              )}
            </div>
          </div>

          <div className="border-t border-outline-variant/20">
            <div className="group border-b border-outline-variant/10">
              <button className="w-full py-5 flex justify-between items-center text-left">
                <span className="text-xs font-bold tracking-[0.1em] text-primary uppercase">
                  DESCRIPCIÓN
                </span>
                <span className="material-symbols-outlined text-sm">add</span>
              </button>
            </div>
            <div className="group border-b border-outline-variant/10">
              <button className="w-full py-5 flex justify-between items-center text-left">
                <span className="text-xs font-bold tracking-[0.1em] text-primary uppercase">
                  INFORMACIÓN DE ENVÍO
                </span>
                <span className="material-symbols-outlined text-sm">add</span>
              </button>
            </div>
            <div className="group border-b border-outline-variant/10">
              <button 
                onClick={() => setOpenAccordion(openAccordion === 'reviews' ? null : 'reviews')}
                className="w-full py-5 flex justify-between items-center text-left"
              >
                <span className="text-xs font-bold tracking-[0.1em] text-primary uppercase">
                  OPINIONES DE CLIENTES {'reviewsCount' in product && (product as Product & { reviewsCount?: number }).reviewsCount ? `(${(product as Product & { reviewsCount?: number }).reviewsCount})` : ''}
                </span>
                <span className="material-symbols-outlined text-sm">
                  {openAccordion === 'reviews' ? 'remove' : 'add'}
                </span>
              </button>
              {openAccordion === 'reviews' && (
                <ProductReviews productId={Number(product.id)} />
              )}
            </div>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="mt-32 max-w-[1440px] mx-auto px-12">
          <h2 className="text-3xl font-serif font-bold tracking-tight text-primary mb-12">
            TAMBIÉN TE PUEDE INTERESAR
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((related) => (
              <div key={related.id} className="group space-y-4">
                <div className="aspect-[3/4] overflow-hidden bg-surface-container-low rounded-lg relative">
                  {related.imageUrls[0] ? (
                    <img
                      src={related.imageUrls[0]}
                      alt={related.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-outline-variant/50">
                      <span className="material-symbols-outlined text-4xl mb-2">image_not_supported</span>
                      <span className="text-[10px] uppercase tracking-widest font-bold">Sin foto</span>
                    </div>
                  )}
                  <button className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm p-3 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300 rounded-full">
                    <span className="material-symbols-outlined text-primary">
                      shopping_bag
                    </span>
                  </button>
                </div>
                <div>
                  <h3 className="text-xs font-bold tracking-wider uppercase truncate" title={related.name}>
                    {related.name || 'Sin Nombre'}
                  </h3>
                  <p className="text-secondary font-bold mt-1">
                    S/ {related.variants?.length > 0 ? Math.min(...related.variants.map((v) => v.sellingPrice)).toFixed(2) : '0.00'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
};
