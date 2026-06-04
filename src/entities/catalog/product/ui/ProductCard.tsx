import { Link } from 'react-router-dom';

export interface ProductCardProps {
  product?: any;
  name?: string;
  price?: string;
  imageUrl?: string;
  imageAlt?: string;
}

export const ProductCard = ({ product, name, price, imageUrl, imageAlt }: ProductCardProps) => {
  const displayName = product?.name || name || 'Product Name';
  const variants = product?.variants || [];
  
  let displayPrice = price || 'S/ 0.00';
  if (variants.length > 0) {
    const minPrice = Math.min(...variants.map(v => Number(v.sellingPrice) || 0));
    displayPrice = `Desde S/ ${minPrice.toFixed(2)}`;
  } else if (product?.sellingPrice) {
    displayPrice = `S/ ${product.sellingPrice}`; 
  }

  const rawImageUrl = (product?.imageUrls && product.imageUrls.length > 0) 
    ? product.imageUrls[0] 
    : (variants.length > 0 && variants[0].imageUrl) 
      ? variants[0].imageUrl 
      : (product?.imageUrl || imageUrl);
  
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
        <p className="text-lg font-bold text-secondary">{displayPrice}</p>
        <button className="w-full mt-2 bg-on-primary-container text-white py-3 text-xs font-bold tracking-widest rounded-md hover:bg-primary-container transition-all active:scale-95 uppercase">
          ADD TO CART
        </button>
      </div>
    </Link>
  );
};
