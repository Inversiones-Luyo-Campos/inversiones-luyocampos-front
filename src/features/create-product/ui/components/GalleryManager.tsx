import React, { useState } from 'react';
import { useUploadProductImageMutation, useDeleteProductImageMutation } from '../../../../entities/catalog/product/api/productApi';

interface GalleryManagerProps {
  productId: number | null;
  images: { id: number; url: string; color: string | null }[];
  availableColors: string[];
}

export const GalleryManager: React.FC<GalleryManagerProps> = ({ productId, images, availableColors }) => {
  const [uploadProductImage, { isLoading: isUploading }] = useUploadProductImageMutation();
  const [deleteProductImage] = useDeleteProductImageMutation();
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !productId) return;

    setError(null);
    try {
      await uploadProductImage({
        id: productId,
        file,
        color: selectedColor || null
      }).unwrap();
    } catch (err) {
      setError('Error al subir la imagen.');
    } finally {
      // Clear input so same file can be uploaded again if needed
      e.target.value = '';
    }
  };

  const handleDelete = async (imageId: number) => {
    if (!productId) return;
    setError(null);
    try {
      await deleteProductImage({ productId, imageId }).unwrap();
    } catch (err) {
      setError('Error al eliminar la imagen.');
    }
  };

  if (!productId) {
    return (
      <div className="p-8 border border-dashed border-outline-variant bg-surface-container-lowest text-center">
        <p className="text-sm text-secondary font-medium">Guarda el producto primero (Paso 1) para habilitar el gestor de galería.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pt-6">
      <div className="flex justify-between items-end border-b border-primary pb-2">
        <h3 className="font-headline font-bold text-lg uppercase tracking-tighter">GESTOR DE GALERÍA</h3>
      </div>
      
      {error && (
        <div className="text-error text-sm font-medium p-3 bg-error-container/20 rounded border border-error/30">
          {error}
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-end gap-4 p-4 bg-surface-container-lowest border border-outline-variant/30 rounded">
        <div className="flex-1 w-full">
          <label className="block text-[10px] font-label font-bold text-secondary mb-2 uppercase tracking-widest">
            1. SELECCIONA LA ETIQUETA DE COLOR (OPCIONAL)
          </label>
          <select 
            value={selectedColor} 
            onChange={(e) => setSelectedColor(e.target.value)}
            className="w-full bg-transparent border-b border-outline focus:border-primary p-2 text-sm uppercase"
          >
            <option value="">-- GALERÍA GENERAL (TODOS LOS COLORES) --</option>
            {availableColors.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        
        <div className="flex-1 w-full">
          <label className="block text-[10px] font-label font-bold text-secondary mb-2 uppercase tracking-widest">
            2. SUBE LA FOTO
          </label>
          <label className={`cursor-pointer bg-primary text-on-primary px-6 py-2.5 font-bold uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 transition-opacity w-full ${isUploading ? 'opacity-50 pointer-events-none' : 'hover:opacity-90'}`}>
            <span className="material-symbols-outlined text-sm">{isUploading ? 'hourglass_empty' : 'upload'}</span>
            {isUploading ? 'SUBIENDO...' : 'SELECCIONAR ARCHIVO'}
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              onChange={handleFileChange}
              disabled={isUploading}
            />
          </label>
        </div>
      </div>

      <div className="pt-4">
        {images.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {images
              .filter(img => !selectedColor || (img.color?.trim()?.toUpperCase() === selectedColor.trim().toUpperCase()))
              .map(img => (
              <div key={img.id} className="relative group aspect-[4/5] bg-surface-container rounded overflow-hidden border border-outline-variant/20 shadow-sm">
                <img src={img.url} alt="Gallery item" className="w-full h-full object-cover" />
                <div className="absolute top-0 left-0 right-0 p-2 bg-gradient-to-b from-black/70 to-transparent">
                  <span className="text-[10px] font-bold text-white uppercase tracking-wider drop-shadow-md">
                    {img.color || 'GENERAL'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(img.id)}
                  className="absolute bottom-2 right-2 bg-error text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all hover:scale-110 shadow-lg"
                  title="Eliminar foto"
                >
                  <span className="material-symbols-outlined text-sm">delete</span>
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 border border-dashed border-outline-variant/50 bg-surface-container-lowest text-center rounded">
            <p className="text-sm text-secondary">No hay fotos en la galería.</p>
          </div>
        )}
      </div>
    </div>
  );
};
