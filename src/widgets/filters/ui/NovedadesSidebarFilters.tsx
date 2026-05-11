import React from 'react';

export const NovedadesSidebarFilters: React.FC = () => {
  return (
    <aside className="w-72 bg-surface-container-low p-8 border-r border-outline-variant/20">
      <h2 className="text-[#001F3F] font-bold text-sm tracking-widest uppercase mb-8">FILTROS</h2>
      
      <div className="space-y-6">
        <div>
          <h3 className="text-[10px] font-bold text-secondary uppercase tracking-[0.2em] mb-4">Categoría</h3>
          <div className="space-y-3">
            {['Casa', 'Entretenimiento', 'Útiles Escolares', 'Arte Deportiva'].map(cat => (
              <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                <input className="w-4 h-4 border-outline rounded-none checked:bg-primary" type="checkbox" />
                <span className="text-xs uppercase tracking-wider text-on-surface group-hover:text-primary">{cat}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="pt-8">
          <h3 className="text-[10px] font-bold text-secondary uppercase tracking-[0.2em] mb-4">Rango de Precio</h3>
          <div className="space-y-4">
            <div className="h-1 bg-surface-container-highest relative">
              <div className="absolute inset-y-0 left-0 w-1/2 bg-primary"></div>
              <div className="absolute -top-1.5 left-0 w-4 h-4 bg-primary"></div>
              <div className="absolute -top-1.5 left-1/2 w-4 h-4 bg-primary"></div>
            </div>
            <div className="flex justify-between gap-4">
              <div className="flex-1">
                <span className="block text-[8px] text-secondary mb-1">MIN</span>
                <div className="border-b border-outline py-1 text-[10px] font-bold">S/ 0</div>
              </div>
              <div className="flex-1 text-right">
                <span className="block text-[8px] text-secondary mb-1">MAX</span>
                <div className="border-b border-outline py-1 text-[10px] font-bold">S/ 500</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
