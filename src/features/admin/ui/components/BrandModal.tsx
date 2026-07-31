import React, { useState } from 'react';
import { useCreateBrandMutation, useUpdateBrandMutation } from '../../../../entities/catalog/brand/api/brandApi';
import type { Brand } from '../../../../entities/catalog/brand/model/types';

interface BrandModalProps {
  onClose: () => void;
  editingBrand?: Brand | null;
}

export const BrandModal = ({ onClose, editingBrand }: BrandModalProps) => {
  const [createBrand, { isLoading: isCreating }] = useCreateBrandMutation();
  const [updateBrand, { isLoading: isUpdating }] = useUpdateBrandMutation();
  const isLoading = isCreating || isUpdating;
  
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: editingBrand?.name || '',
    slug: editingBrand?.slug || '',
    isActive: editingBrand ? editingBrand.isActive : true,
  });

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    try {
      if (editingBrand) {
        await updateBrand({ 
          id: editingBrand.id, 
          name: formData.name, 
          slug: formData.slug,
          isActive: formData.isActive
        }).unwrap();
      } else {
        await createBrand({ 
          name: formData.name, 
          slug: formData.slug 
        }).unwrap();
      }
      onClose();
    } catch (error: unknown) {
      const err = error as { data?: { message?: string } };
      setErrorMsg(err?.data?.message || 'Error al guardar la marca');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto py-10">
      <div className="bg-white p-8 max-w-md w-full shadow-2xl border-t-4 border-black relative">
        <button onClick={onClose} className="absolute top-6 right-6 text-secondary hover:text-black transition-colors">
          <span className="material-symbols-outlined">close</span>
        </button>
        <h3 className="text-xl font-headline font-bold text-[#160000] mb-2 uppercase tracking-tighter">
          {editingBrand ? 'EDITAR MARCA' : 'NUEVA MARCA'}
        </h3>
        <p className="text-xs text-secondary mb-6 leading-relaxed">
          {editingBrand 
            ? 'Modifica los detalles de esta marca existente.' 
            : 'Crea una nueva marca para organizar tus productos.'}
        </p>

        {errorMsg && (
          <div className="bg-error/10 border-l-4 border-error text-error px-4 py-2 mb-6 text-[11px] font-bold uppercase tracking-wide">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[10px] font-headline font-bold text-[#160000] uppercase tracking-widest mb-2">Nombre de la Marca</label>
            <input
              required
              type="text"
              placeholder="Ej. Nike"
              className="w-full bg-surface-container-lowest border border-outline-variant p-3 text-sm focus:outline-none focus:border-black"
              value={formData.name}
              onChange={e => {
                const newName = e.target.value;
                setFormData({ ...formData, name: newName, slug: generateSlug(newName) });
              }}
            />
          </div>

          <div>
            <label className="block text-[10px] font-headline font-bold text-[#160000] uppercase tracking-widest mb-2">Slug (URL amigable)</label>
            <input
              required
              type="text"
              placeholder="ej-nike"
              className="w-full bg-surface-container-lowest border border-outline-variant p-3 text-sm focus:outline-none focus:border-black bg-surface-container opacity-70"
              value={formData.slug}
              onChange={e => setFormData({ ...formData, slug: e.target.value })}
            />
          </div>

          {editingBrand && (
            <div className="flex items-center gap-3 mt-4">
              <input
                type="checkbox"
                id="isActiveBrand"
                checked={formData.isActive}
                onChange={e => setFormData({ ...formData, isActive: e.target.checked })}
                className="w-4 h-4 text-black focus:ring-black border-outline-variant rounded"
              />
              <label htmlFor="isActiveBrand" className="text-sm font-bold text-[#160000] cursor-pointer select-none">
                MARCA ACTIVA
              </label>
            </div>
          )}
          
          <div className="pt-6 border-t border-outline-variant">
            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full py-4 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-black/90 transition-colors disabled:opacity-50"
            >
              {isLoading ? 'GUARDANDO...' : (editingBrand ? 'GUARDAR CAMBIOS' : 'CREAR MARCA')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
