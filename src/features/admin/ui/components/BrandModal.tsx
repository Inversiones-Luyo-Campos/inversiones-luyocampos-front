import React, { useState } from 'react';
import { useCreateBrandMutation, useUpdateBrandMutation, useUploadBrandImageMutation } from '../../../../entities/catalog/brand/api/brandApi';
import type { Brand } from '../../../../entities/catalog/brand/model/types';

interface BrandModalProps {
  onClose: () => void;
  editingBrand?: Brand | null;
}

export const BrandModal = ({ onClose, editingBrand }: BrandModalProps) => {
  const [createBrand, { isLoading: isCreating }] = useCreateBrandMutation();
  const [updateBrand, { isLoading: isUpdating }] = useUpdateBrandMutation();
  const [uploadBrandImage, { isLoading: isUploading }] = useUploadBrandImageMutation();
  const isLoading = isCreating || isUpdating || isUploading;
  
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(editingBrand?.imageUrl || null);
  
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
      let brandId = editingBrand?.id;
      if (editingBrand) {
        await updateBrand({ 
          id: editingBrand.id, 
          name: formData.name, 
          slug: formData.slug,
          isActive: formData.isActive
        }).unwrap();
      } else {
        const res = await createBrand({ 
          name: formData.name, 
          slug: formData.slug 
        }).unwrap();
        brandId = res.id;
      }
      
      if (brandId && imageFile) {
        await uploadBrandImage({ id: brandId, file: imageFile }).unwrap();
      }
      
      onClose();
    } catch (error: unknown) {
      const err = error as { data?: { message?: string } };
      setErrorMsg(err?.data?.message || 'Error al guardar la marca');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white p-6 md:p-8 max-w-md w-full shadow-2xl border-t-4 border-black relative max-h-[90vh] overflow-y-auto">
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
          <div className="flex flex-col items-center justify-center mb-6">
            <label className="cursor-pointer relative group">
              <div className="w-24 h-24 rounded-full bg-surface-container-low border-2 border-dashed border-outline-variant flex items-center justify-center overflow-hidden">
                {imagePreview ? (
                  <img src={imagePreview} alt="Logo de la marca" className="w-full h-full object-cover" />
                ) : (
                  <span className="material-symbols-outlined text-outline text-3xl">image</span>
                )}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined text-white">upload</span>
                </div>
              </div>
              <input 
                type="file" 
                className="hidden" 
                accept="image/*" 
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setImageFile(file);
                    setImagePreview(URL.createObjectURL(file));
                  }
                }} 
              />
            </label>
            <span className="text-[10px] font-label font-bold text-secondary uppercase tracking-widest mt-2">LOGO DE LA MARCA (OPCIONAL)</span>
          </div>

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
