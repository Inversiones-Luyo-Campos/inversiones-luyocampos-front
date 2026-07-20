import { Link } from 'react-router-dom';
import type { Product } from '../model/types';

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
        <div className="flex gap-0.5 text-[#D4AF37]">
          <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
          <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
          <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
          <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
          <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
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
        
        <div className="w-full mt-2 bg-on-primary-container text-white py-3 text-xs font-bold tracking-widest text-center rounded-md hover:bg-primary-container transition-all active:scale-95 uppercase">
          VER DETALLES
        </div>
      </div>
    </Link>
  );
};
