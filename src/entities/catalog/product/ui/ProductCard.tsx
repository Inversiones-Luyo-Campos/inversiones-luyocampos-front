import { Link, useNavigate } from 'react-router-dom';
import type { Product } from '../model/types';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../app/store';
import { addItem } from '../../../../features/cart/model/cartSlice';
import { useAddToCartMutation } from '../../../../entities/sales/cart/api/cartApi';

export interface ProductCardProps {
  product?: Product;
  name?: string;
  price?: string;
  imageUrl?: string;
  imageAlt?: string;
}

export const ProductCard = ({ product, name, price, imageUrl, imageAlt }: ProductCardProps) => {
  const displayName = product?.name || name || 'Product Name';
  const variants = product?.variants || [];
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { sessionId } = useSelector((state: RootState) => state.cart);
  const [addToCart] = useAddToCartMutation();
  
  let displayPrice = price || 'S/ 0.00';
  let originalPrice = '';
  let promotionName = '';
  let isDiscounted = false;

  if (variants.length > 0) {
    // Buscar si alguna variante tiene descuento
    const discountedVariant = variants.find(v => v.discountedPrice);
    
    if (discountedVariant) {
      isDiscounted = true;
      promotionName = discountedVariant.activePromotionName || 'OFERTA';
      originalPrice = `S/ ${Number(discountedVariant.sellingPrice).toFixed(2)}`;
      displayPrice = `S/ ${Number(discountedVariant.discountedPrice).toFixed(2)}`;
    } else {
      const minPrice = Math.min(...variants.map(v => Number(v.sellingPrice) || 0));
      displayPrice = `Desde S/ ${minPrice.toFixed(2)}`;
    }
  }

  const rawImageUrl = (product?.imageUrls && product.imageUrls.length > 0) 
    ? product.imageUrls[0] 
    : (variants.length > 0 && variants[0].imageUrl) 
      ? variants[0].imageUrl 
      : imageUrl;
  
  const finalImageUrl = (rawImageUrl && (rawImageUrl.startsWith('http://') || rawImageUrl.startsWith('https://')))
    ? rawImageUrl
    : 'https://via.placeholder.com/300x400?text=No+Image';

  const productId = product?.id || 1;

  return (
    <Link to={`/producto/${productId}`} className="group flex flex-col cursor-pointer">
      <div className="relative aspect-[3/4] overflow-hidden bg-surface-container-low rounded-lg mb-4">
        <img 
          alt={imageAlt || displayName}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
          src={finalImageUrl}
          title={displayName}
        />
        <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500"></div>
        {isDiscounted && (
          <div className="absolute top-4 left-4 bg-[#ff3523] text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest">
            {promotionName}
          </div>
        )}
      </div>
      <div className="space-y-2 flex-1 flex flex-col">
        <div className="flex items-center gap-1">
          <div className="flex gap-0.5 text-[#D4AF37]">
            {[1, 2, 3, 4, 5].map((star) => {
              const rating = product?.averageRating || 0;
              if (rating >= star) {
                return <span key={star} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>;
              } else if (rating >= star - 0.5) {
                return <span key={star} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star_half</span>;
              } else {
                return <span key={star} className="material-symbols-outlined text-sm text-outline-variant/30" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>;
              }
            })}
          </div>
          {product?.reviewsCount ? (
            <span className="text-[10px] text-secondary font-medium ml-1">({product.reviewsCount})</span>
          ) : null}
        </div>
        <h3 className="text-sm font-bold tracking-tight text-on-surface uppercase flex-1">{displayName}</h3>
        
        <div className="flex flex-col">
          {isDiscounted && (
            <span className="text-xs text-secondary line-through font-medium">{originalPrice}</span>
          )}
          <p className={`text-lg font-bold ${isDiscounted ? 'text-[#ff3523]' : 'text-secondary'}`}>
            {displayPrice}
          </p>
        </div>
        
        <div className="w-full mt-2 flex gap-2">
          <div className="flex-1 bg-surface-container-low text-primary border border-outline-variant/30 py-3 text-[10px] sm:text-xs font-bold tracking-widest text-center rounded-md hover:bg-surface-container-high transition-all active:scale-95 uppercase flex items-center justify-center">
            VER DETALLES
          </div>
          <button 
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              
              const token = sessionStorage.getItem('access_token');
              if (!token) {
                navigate('/login');
                return;
              }
              
              if (variants.length > 0) {
                // Agregamos la primera variante por defecto si el usuario hace clic rápido
                const variantToAdd = variants.find(v => v.stock > 0) || variants[0];
                dispatch(addItem({
                  productId: product?.id || 1,
                  variantSku: variantToAdd.sku,
                  name: displayName,
                  price: Number(variantToAdd.discountedPrice || variantToAdd.sellingPrice),
                  quantity: 1,
                  imageUrl: finalImageUrl
                }));

                // También le avisamos al backend para que lo guarde en su DB (necesario para el Checkout)
                addToCart({
                  sessionId,
                  variantSku: variantToAdd.sku,
                  quantity: 1,
                  unitPrice: Number(variantToAdd.discountedPrice || variantToAdd.sellingPrice),
                  productId: product?.id || 1
                });
              } else {
                // Si no hay variantes (raro pero posible), redirigir a ver detalles
                navigate(`/producto/${productId}`);
              }
            }}
            title="Añadir al carrito"
            className="bg-on-primary-container text-white px-4 py-3 rounded-md hover:bg-primary-container transition-all active:scale-95 flex items-center justify-center shadow-md shadow-on-primary-container/20"
          >
            <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>add_shopping_cart</span>
          </button>
        </div>
      </div>
    </Link>
  );
};
