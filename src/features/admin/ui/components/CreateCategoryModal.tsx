import React, { useState } from 'react';
import { useCreateCategoryMutation, useUpdateCategoryMutation } from '../../../../entities/catalog/category/api/categoryApi';
import { useGetCatalogsQuery } from '../../../../entities/catalog/catalogs/api/catalogApi';
import type { Category } from '../../../../entities/catalog/category/model/types';

interface CreateCategoryModalProps {
  onClose: () => void;
  editingCategory?: Category | null;
}

export const CreateCategoryModal = ({ onClose, editingCategory }: CreateCategoryModalProps) => {
  const [createCategory, { isLoading: isCreating }] = useCreateCategoryMutation();
  const [updateCategory, { isLoading: isUpdating }] = useUpdateCategoryMutation();
  const { data: catalogs } = useGetCatalogsQuery();
  const isLoading = isCreating || isUpdating;
  
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: editingCategory?.name || '',
    slug: editingCategory?.slug || '',
    catalogId: editingCategory?.catalogId || 1,
    description: editingCategory?.description || '',
    prefix: editingCategory?.prefix || '',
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
      const payload = {
        name: formData.name,
        slug: formData.slug,
        catalog_id: Number(formData.catalogId),
        description: formData.description || undefined,
        prefix: formData.prefix ? formData.prefix.toUpperCase() : undefined,
      };

      if (editingCategory) {
        await updateCategory({ id: editingCategory.id, data: payload }).unwrap();
      } else {
        await createCategory(payload).unwrap();
      }
      onClose();
    } catch (error: unknown) {
      const err = error as { data?: { message?: string } };
      setErrorMsg(err?.data?.message || 'Error al guardar la categoría');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white p-6 md:p-8 max-w-md w-full shadow-2xl border-t-4 border-black relative max-h-[90vh] overflow-y-auto">
        <button onClick={onClose} className="absolute top-6 right-6 text-secondary hover:text-black transition-colors">
          <span className="material-symbols-outlined">close</span>
        </button>
        <h3 className="text-xl font-headline font-bold text-[#160000] mb-2 uppercase tracking-tighter">
          {editingCategory ? 'EDITAR CATEGORÍA' : 'NUEVA CATEGORÍA'}
        </h3>
        <p className="text-xs text-secondary mb-6 leading-relaxed">
          {editingCategory 
            ? 'Modifica los detalles de esta categoría existente.' 
            : 'Crea una nueva categoría para organizar tus productos.'}
        </p>

        {errorMsg && (
          <div className="bg-error/10 border-l-4 border-error text-error px-4 py-2 mb-6 text-[11px] font-bold uppercase tracking-wide">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[10px] font-headline font-bold text-[#160000] uppercase tracking-widest mb-2">Catálogo</label>
            <select
              required
              className="w-full bg-surface-container-lowest border border-outline-variant p-3 text-sm focus:outline-none focus:border-black appearance-none cursor-pointer"
              value={formData.catalogId}
              onChange={e => setFormData({ ...formData, catalogId: Number(e.target.value) })}
            >
              {catalogs?.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-headline font-bold text-[#160000] uppercase tracking-widest mb-2">Nombre de la Categoría</label>
            <input
              required
              type="text"
              placeholder="Ej. Casacas"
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
              placeholder="ej-casacas"
              className="w-full bg-surface-container-lowest border border-outline-variant p-3 text-sm focus:outline-none focus:border-black bg-surface-container opacity-70"
              value={formData.slug}
              onChange={e => setFormData({ ...formData, slug: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-[10px] font-headline font-bold text-[#160000] uppercase tracking-widest mb-2">Prefijo (Para Código Autogenerado)</label>
            <input
              type="text"
              maxLength={10}
              placeholder="Ej. CAS"
              className="w-full bg-surface-container-lowest border border-outline-variant p-3 text-sm focus:outline-none focus:border-black uppercase"
              value={formData.prefix}
              onChange={e => setFormData({ ...formData, prefix: e.target.value })}
            />
            <p className="text-[10px] text-secondary mt-1">Opcional. Se usará para autogenerar códigos como CAS-001.</p>
          </div>

          <div>
            <label className="block text-[10px] font-headline font-bold text-[#160000] uppercase tracking-widest mb-2">Descripción (Opcional)</label>
            <input
              type="text"
              className="w-full bg-surface-container-lowest border border-outline-variant p-3 text-sm focus:outline-none focus:border-black"
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
            />
          </div>
          
          <div className="pt-6 border-t border-outline-variant">
            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full py-4 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-black/90 transition-colors disabled:opacity-50"
            >
              {isLoading ? 'GUARDANDO...' : (editingCategory ? 'GUARDAR CAMBIOS' : 'CREAR CATEGORÍA')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
