import React from 'react';

interface NovedadesProductCardProps {
  title: string;
  price: string;
  imageUrl: string;
  imageAlt: string;
}

export const NovedadesProductCard: React.FC<NovedadesProductCardProps> = ({ title, price, imageUrl, imageAlt }) => {
  return (
    <div className="flex flex-col">
      <div className="aspect-[4/5] bg-surface-container-low mb-4 relative overflow-hidden group">
        <img 
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
          src={imageUrl}
          alt={title}
          title={imageAlt}
        />
      </div>
      <div className="space-y-1">
        <div className="flex gap-0.5 text-[#D4AF37]">
          <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
          <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
          <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
          <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
          <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
        </div>
        <h3 className="text-sm font-bold tracking-tight uppercase">{title}</h3>
        <p className="text-lg font-bold text-[#001F3F]">{price}</p>
        <button className="w-full bg-[#FF3B30] text-white py-3 mt-4 text-[10px] font-bold tracking-[0.2em] hover:bg-red-700 transition-colors uppercase">
          AGREGAR AL CARRITO
        </button>
      </div>
    </div>
  );
};
