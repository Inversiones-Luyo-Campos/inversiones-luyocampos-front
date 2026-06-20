import React from 'react';
import type { UseFieldArrayReturn, UseFormRegister } from 'react-hook-form';
import type { CreateProductPayload } from '../../../../entities/catalog/product/model/types';

interface VariantsTableProps {
  isFashion: boolean;
  fields: UseFieldArrayReturn<CreateProductPayload, 'variants'>['fields'];
  append: UseFieldArrayReturn<CreateProductPayload, 'variants'>['append'];
  remove: UseFieldArrayReturn<CreateProductPayload, 'variants'>['remove'];
  register: UseFormRegister<CreateProductPayload>;
}

export const VariantsTable: React.FC<VariantsTableProps> = ({ isFashion, fields, append, remove, register }) => {
  return (
    <div className="space-y-6 pt-6">
      <div className="flex justify-between items-end border-b border-primary pb-2">
        <h3 className="font-headline font-bold text-lg uppercase tracking-tighter">VARIANTES Y STOCK</h3>
        <button 
          type="button" 
          onClick={() => append({ sku: '', color: '', size: '', purchase_price: 0, selling_price: 0, stock: 0 })} 
          className="text-[10px] font-label font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-surface-container p-2 transition-colors"
        >
          <span className="material-symbols-outlined text-sm">add</span> AÑADIR VARIANTE
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-surface-container-low text-left">
              <th className="p-4 text-[10px] font-label font-bold uppercase tracking-widest border-b border-outline-variant">SKU</th>
              {isFashion && <th className="p-4 text-[10px] font-label font-bold uppercase tracking-widest border-b border-outline-variant">COLOR</th>}
              {isFashion && <th className="p-4 text-[10px] font-label font-bold uppercase tracking-widest border-b border-outline-variant text-center">TALLA</th>}
              <th className="p-4 text-[10px] font-label font-bold uppercase tracking-widest border-b border-outline-variant text-center">COMPRA (S/)</th>
              <th className="p-4 text-[10px] font-label font-bold uppercase tracking-widest border-b border-outline-variant text-center">VENTA (S/)</th>
              <th className="p-4 text-[10px] font-label font-bold uppercase tracking-widest border-b border-outline-variant text-center">STOCK</th>
              <th className="p-4 text-[10px] font-label font-bold uppercase tracking-widest border-b border-outline-variant text-right"></th>
            </tr>
          </thead>
          <tbody className="text-sm font-headline">
            {fields.map((field, index) => (
              <tr key={field.id} className="border-b border-outline-variant/30 hover:bg-surface-container-lowest transition-colors">
                <td className="p-2"><input {...register(`variants.${index}.sku`, { required: true })} className="w-full bg-transparent border-b border-transparent focus:border-outline p-2 text-sm uppercase" placeholder="SKU" /></td>
                {isFashion && <td className="p-2"><input {...register(`variants.${index}.color`, { required: isFashion })} className="w-full bg-transparent border-b border-transparent focus:border-outline p-2 text-sm uppercase" placeholder="COLOR" /></td>}
                {isFashion && <td className="p-2"><input {...register(`variants.${index}.size`, { required: isFashion })} className="w-full text-center bg-transparent border-b border-transparent focus:border-outline p-2 text-sm uppercase" placeholder="TALLA" /></td>}
                <td className="p-2"><input {...register(`variants.${index}.purchase_price`, { required: true, valueAsNumber: true })} type="number" step="0.01" className="w-full text-center bg-transparent border-b border-transparent focus:border-outline p-2 text-sm" placeholder="0.00" /></td>
                <td className="p-2"><input {...register(`variants.${index}.selling_price`, { required: true, valueAsNumber: true })} type="number" step="0.01" className="w-full text-center bg-transparent border-b border-transparent focus:border-outline p-2 text-sm" placeholder="0.00" /></td>
                <td className="p-2"><input {...register(`variants.${index}.stock`, { required: true, valueAsNumber: true })} type="number" className="w-full text-center bg-transparent border-b border-transparent focus:border-outline p-2 text-sm font-bold" placeholder="0" /></td>
                <td className="p-2 text-right">
                  {fields.length > 1 && (
                    <button type="button" onClick={() => remove(index)} className="text-error hover:bg-error-container p-2 rounded-full transition-colors">
                      <span className="material-symbols-outlined text-sm">delete</span>
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
