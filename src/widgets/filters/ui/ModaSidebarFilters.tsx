import React from 'react';

export const ModaSidebarFilters: React.FC = () => {
  return (
    <aside className="w-full md:w-1/4 space-y-10">
      <h2 className="text-[#476083] text-xl font-semibold tracking-wide uppercase border-b border-outline-variant/20 pb-4">
        FILTROS
      </h2>
      
      {/* Categoría */}
      <section className="space-y-4">
        <h3 className="text-sm font-bold text-on-surface uppercase tracking-widest">CATEGORÍA</h3>
        <div className="space-y-3">
          {['Pijamas', 'Polos', 'Shorts', 'Lencería'].map(cat => (
            <label key={cat} className="flex items-center gap-3 cursor-pointer group">
              <input className="w-4 h-4 rounded border-outline-variant text-secondary focus:ring-secondary transition-all" type="checkbox" />
              <span className="text-sm font-medium text-on-surface-variant group-hover:text-secondary">{cat}</span>
            </label>
          ))}
        </div>
      </section>

      {/* Marca */}
      <section className="space-y-4">
        <h3 className="text-sm font-bold text-on-surface uppercase tracking-widest">MARCA</h3>
        <div className="space-y-3">
          {['UDY', 'Bahar', 'Reginatta', 'Adiel'].map(marca => (
            <label key={marca} className="flex items-center gap-3 cursor-pointer group">
              <input className="w-4 h-4 rounded border-outline-variant text-secondary focus:ring-secondary transition-all" type="checkbox" />
              <span className="text-sm font-medium text-on-surface-variant group-hover:text-secondary">{marca}</span>
            </label>
          ))}
        </div>
      </section>

      {/* Talla */}
      <section className="space-y-4">
        <h3 className="text-sm font-bold text-on-surface uppercase tracking-widest">TALLA</h3>
        <div className="flex flex-wrap gap-2">
          {['S', 'M', 'L', 'XL'].map((talla, index) => (
            <button key={talla} className={`w-10 h-10 border ${index === 1 ? 'border-secondary bg-secondary text-white' : 'border-outline-variant hover:border-secondary hover:text-secondary'} text-xs font-bold transition-all flex items-center justify-center`}>
              {talla}
            </button>
          ))}
        </div>
      </section>

      {/* Color */}
      <section className="space-y-4">
        <h3 className="text-sm font-bold text-on-surface uppercase tracking-widest">COLOR</h3>
        <div className="flex flex-wrap gap-3">
          <button className="w-8 h-8 rounded-full bg-[#001c3a] border border-outline-variant/20 transition-transform hover:scale-110" title="Deep Navy"></button>
          <button className="w-8 h-8 rounded-full bg-[#ffffff] border border-outline-variant transition-transform hover:scale-110" title="White"></button>
          <button className="w-8 h-8 rounded-full bg-[#ff3523] border border-outline-variant/20 transition-transform hover:scale-110" title="Vibrant Red"></button>
          <button className="w-8 h-8 rounded-full bg-[#1a1c1c] border border-outline-variant/20 transition-transform hover:scale-110" title="Black"></button>
          <button className="w-8 h-8 rounded-full bg-[#dadada] border border-outline-variant/20 transition-transform hover:scale-110" title="Gray"></button>
        </div>
      </section>
    </aside>
  );
};
