import { useState } from 'react';
import {
  useCreateCatalogMutation,
  useUpdateCatalogMutation,
} from '../../../../entities/catalog/catalogs/api/catalogApi';
import type { Catalog } from '../../../../entities/catalog/catalogs/model/types';

interface CatalogModalProps {
  onClose: () => void;
  editingCatalog?: Catalog | null;
}

const slugify = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const CatalogModal = ({
  onClose,
  editingCatalog,
}: CatalogModalProps) => {
  const [createCatalog, { isLoading: isCreating }] = useCreateCatalogMutation();
  const [updateCatalog, { isLoading: isUpdating }] = useUpdateCatalogMutation();

  const [name, setName] = useState(editingCatalog?.name || '');
  const [slug, setSlug] = useState(editingCatalog?.slug || '');
  const [description, setDescription] = useState(
    editingCatalog?.description || '',
  );
  const [isActive, setIsActive] = useState(editingCatalog?.isActive ?? true);
  const [slugTouched, setSlugTouched] = useState(Boolean(editingCatalog));
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const isSaving = isCreating || isUpdating;

  const handleNameChange = (val: string) => {
    setName(val);
    if (!slugTouched) {
      setSlug(slugify(val));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !slug.trim()) {
      setErrorMsg('El nombre y el slug son obligatorios.');
      return;
    }

    try {
      if (editingCatalog) {
        await updateCatalog({
          id: editingCatalog.id,
          data: {
            name: name.trim(),
            slug: slug.trim().toLowerCase(),
            description: description.trim(),
            isActive,
          },
        }).unwrap();
      } else {
        await createCatalog({
          name: name.trim(),
          slug: slug.trim().toLowerCase(),
          description: description.trim(),
        }).unwrap();
      }
      onClose();
    } catch (error: unknown) {
      const errData = (error as { data?: { message?: string } })?.data;
      setErrorMsg(errData?.message || 'Error al guardar el catálogo.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white p-8 max-w-md w-full shadow-2xl border-t-4 border-black">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-headline font-bold uppercase tracking-tighter">
            {editingCatalog ? 'EDITAR CATÁLOGO' : 'NUEVO CATÁLOGO'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-secondary hover:text-black"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 bg-error/10 border border-error text-error text-xs font-bold">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
              NOMBRE DEL CATÁLOGO *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="Ej. HOGAR, NIÑOS, DEPORTE..."
              className="w-full px-3 py-2 border border-outline-variant text-xs outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
              SLUG (URL) *
            </label>
            <input
              type="text"
              required
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(e.target.value);
              }}
              placeholder="ej. hogar"
              className="w-full px-3 py-2 border border-outline-variant text-xs font-mono outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
              DESCRIPCIÓN
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Descripción opcional del catálogo..."
              className="w-full px-3 py-2 border border-outline-variant text-xs outline-none focus:border-black"
            />
          </div>

          {editingCatalog && (
            <label className="flex items-center gap-2 text-xs font-headline font-bold uppercase tracking-wider cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="rounded border-outline-variant text-black focus:ring-black"
              />
              CATÁLOGO ACTIVO
            </label>
          )}

          <div className="flex justify-end gap-3 pt-4 border-t border-outline-variant/30">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 border border-outline text-[11px] font-headline font-bold uppercase tracking-widest hover:bg-surface-container"
            >
              CANCELAR
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="px-6 py-2.5 bg-black text-white text-[11px] font-headline font-bold uppercase tracking-widest hover:bg-black/85 disabled:opacity-50"
            >
              {isSaving
                ? 'GUARDANDO...'
                : editingCatalog
                  ? 'ACTUALIZAR'
                  : 'CREAR CATÁLOGO'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
