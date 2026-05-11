import React from 'react';

interface ModaProductCardProps {
  title: string;
  price: string;
  imageUrl: string;
  imageAlt: string;
}

export const ModaProductCard: React.FC<ModaProductCardProps> = ({ title, price, imageUrl, imageAlt }) => {
  return (
    <article className="group">
      <div className="relative aspect-[3/4] overflow-hidden bg-surface-container-low rounded-lg mb-6">
        <img 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
          src={imageUrl}
          title={imageAlt}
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
        <h3 className="text-sm font-bold tracking-tight text-on-surface uppercase">{title}</h3>
        <p className="text-lg font-medium text-secondary">{price}</p>
        <button className="w-full mt-4 bg-on-primary-container text-white py-3 text-xs font-bold tracking-widest rounded-md hover:bg-primary-container transition-all active:scale-95 uppercase">
          AGREGAR AL CARRITO
        </button>
      </div>
    </article>
  );
};
