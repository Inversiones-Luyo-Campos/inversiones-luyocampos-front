import React, { useState } from 'react';
import type { UseFieldArrayReturn, UseFormRegister } from 'react-hook-form';
import type { CreateProductPayload } from '../../../../entities/catalog/product/model/types';
import { useUploadVariantImageMutation } from '../../../../entities/catalog/product/api/productApi';
import { AdminAlertModal } from '../../../admin/ui/components/AdminAlertModal';

interface VariantsTableProps {
  isFashion: boolean;
  fields: UseFieldArrayReturn<CreateProductPayload, 'variants'>['fields'];
  append: UseFieldArrayReturn<CreateProductPayload, 'variants'>['append'];
  remove: UseFieldArrayReturn<CreateProductPayload, 'variants'>['remove'];
  register: UseFormRegister<CreateProductPayload>;
  createdProductId?: number | null;
}

export const VariantsTable: React.FC<VariantsTableProps> = ({ fields, append, remove, register, createdProductId }) => {
  const [uploadVariantImage] = useUploadVariantImageMutation();
  const [uploadingSku, setUploadingSku] = useState<string | null>(null);
  const [modalConfig, setModalConfig] = useState<{
    isOpen: boolean;
    type: 'success' | 'error';
    title: string;
    message: string;
  }>({ isOpen: false, type: 'success', title: '', message: '' });

  const handleUpload = async (sku: string, file: File) => {
    if (!createdProductId || !sku) return;
    setUploadingSku(sku);
    try {
      await uploadVariantImage({ id: createdProductId, sku, file }).unwrap();
      setModalConfig({
        isOpen: true,
        type: 'success',
        title: '¡Foto Subida!',
        message: `La foto para la variante ${sku} se subió exitosamente.`
      });
    } catch {
      // Intentionally ignoring console.error per PR review
      setModalConfig({
        isOpen: true,
        type: 'error',
        title: 'Error de Subida',
        message: 'Ocurrió un error al subir la imagen de la variante. Inténtalo de nuevo.'
      });
    } finally {
      setUploadingSku(null);
    }
  };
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
              <th className="p-4 text-[10px] font-label font-bold uppercase tracking-widest border-b border-outline-variant">COLOR</th>
              <th className="p-4 text-[10px] font-label font-bold uppercase tracking-widest border-b border-outline-variant text-center">TALLA</th>
              <th className="p-4 text-[10px] font-label font-bold uppercase tracking-widest border-b border-outline-variant text-center">COMPRA (S/)</th>
              <th className="p-4 text-[10px] font-label font-bold uppercase tracking-widest border-b border-outline-variant text-center">VENTA (S/)</th>
              <th className="p-4 text-[10px] font-label font-bold uppercase tracking-widest border-b border-outline-variant text-center">STOCK</th>
              <th className="p-4 text-[10px] font-label font-bold uppercase tracking-widest border-b border-outline-variant text-center">FOTO</th>
              <th className="p-4 text-[10px] font-label font-bold uppercase tracking-widest border-b border-outline-variant text-right"></th>
            </tr>
          </thead>
          <tbody className="text-sm font-headline">
            {fields.map((field, index) => (
              <tr key={field.id} className="border-b border-outline-variant/30 hover:bg-surface-container-lowest transition-colors">
                <td className="p-2"><input {...register(`variants.${index}.sku`, { required: true })} className="w-full bg-transparent border-b border-transparent focus:border-outline p-2 text-sm uppercase" placeholder="SKU" /></td>
                <td className="p-2"><input {...register(`variants.${index}.color`)} className="w-full bg-transparent border-b border-transparent focus:border-outline p-2 text-sm uppercase" placeholder="COLOR" /></td>
                <td className="p-2"><input {...register(`variants.${index}.size`)} className="w-full text-center bg-transparent border-b border-transparent focus:border-outline p-2 text-sm uppercase" placeholder="TALLA" /></td>
                <td className="p-2"><input {...register(`variants.${index}.purchase_price`, { required: true, valueAsNumber: true })} type="number" step="0.01" className="w-full text-center bg-transparent border-b border-transparent focus:border-outline p-2 text-sm" placeholder="0.00" /></td>
                <td className="p-2"><input {...register(`variants.${index}.selling_price`, { required: true, valueAsNumber: true })} type="number" step="0.01" className="w-full text-center bg-transparent border-b border-transparent focus:border-outline p-2 text-sm" placeholder="0.00" /></td>
                <td className="p-2"><input {...register(`variants.${index}.stock`, { required: true, valueAsNumber: true })} type="number" className="w-full text-center bg-transparent border-b border-transparent focus:border-outline p-2 text-sm font-bold" placeholder="0" /></td>
                <td className="p-2 text-center">
                  {createdProductId ? (
                    <label className={`cursor-pointer text-primary hover:bg-surface-container p-2 rounded-full transition-colors flex items-center justify-center ${uploadingSku === field.sku ? 'opacity-50 pointer-events-none' : ''}`}>
                      <span className="material-symbols-outlined text-sm">{uploadingSku === field.sku ? 'hourglass_empty' : 'add_a_photo'}</span>
                      <input 
                        type="file" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          const sku = (document.querySelector(`input[name="variants.${index}.sku"]`) as HTMLInputElement)?.value || field.sku;
                          if (file && sku) {
                            handleUpload(sku, file);
                          }
                        }}
                      />
                    </label>
                  ) : (
                    <span className="text-[9px] font-bold text-secondary/50 uppercase tracking-widest leading-tight block w-16 mx-auto text-center">
                      GUARDAR<br/>PASO 1
                    </span>
                  )}
                </td>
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
      <AdminAlertModal 
        isOpen={modalConfig.isOpen}
        type={modalConfig.type}
        title={modalConfig.title}
        message={modalConfig.message}
        onClose={() => setModalConfig(prev => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
};
