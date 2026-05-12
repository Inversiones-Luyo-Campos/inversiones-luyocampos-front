import type { Product } from '../model/types';

interface ModaProductCardProps {
  product: Product;
}

export const ModaProductCard = ({ product }: ModaProductCardProps) => {
  const imgUrl = product.imageUrl && product.imageUrl !== 'default_product' 
    ? `http://localhost:3000/uploads/products/${product.imageUrl}.webp`
    : 'https://via.placeholder.com/300x400?text=Sin+Imagen';

  return (
    <article className="group">
      <div className="relative aspect-[3/4] overflow-hidden bg-surface-container-low rounded-lg mb-6">
        <img 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
          src={imgUrl}
          title={product.name}
        />
        <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500"></div>
      </div>
      <div className="space-y-2">
        <div className="flex gap-0.5 text-[#D4AF37]">
          <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
          <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
          <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
          <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
          <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 0" }}>star</span>
        </div>
        <h3 className="text-sm font-bold tracking-tight text-on-surface uppercase">{product.name}</h3>
        <p className="text-lg font-medium text-secondary">S/ {product.sellingPrice}</p>
        <button className="w-full mt-4 bg-on-primary-container text-white py-3 text-xs font-bold tracking-widest rounded-md hover:bg-primary-container transition-all active:scale-95 uppercase">
          AGREGAR AL CARRITO
        </button>
      </div>
    </article>
  );
};

