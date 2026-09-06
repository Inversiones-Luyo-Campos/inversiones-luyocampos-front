import React from 'react';

export const GeneralSettingsSection = ({ formData, handleChange }: { formData: Record<string, string>, handleChange: (k: string, v: string) => void }) => {
  return (
    <section className="mb-12 bg-surface-container-lowest p-6 border border-outline-variant rounded">
      <h2 className="text-xl font-headline font-bold text-[#160000] mb-6 uppercase tracking-tighter border-b border-outline-variant pb-2">Configuración General</h2>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-primary mb-2">Umbral de Alertas de Stock Bajo</label>
          <p className="text-xs text-secondary mb-3">Define a partir de qué cantidad de stock restante el sistema enviará correos automáticos de alerta y mostrará advertencias globales.</p>
          <select 
            value={formData.LOW_STOCK_THRESHOLD || '3'} 
            onChange={(e) => handleChange('LOW_STOCK_THRESHOLD', e.target.value)}
            className="w-full max-w-xs p-3 bg-transparent border border-outline focus:border-primary text-sm outline-none transition-colors"
          >
            <option value="1">1 o menos</option>
            <option value="2">2 o menos</option>
            <option value="3">3 o menos</option>
            <option value="5">5 o menos</option>
            <option value="10">10 o menos</option>
            <option value="20">20 o menos</option>
          </select>
        </div>
      </div>
    </section>
  );
};
