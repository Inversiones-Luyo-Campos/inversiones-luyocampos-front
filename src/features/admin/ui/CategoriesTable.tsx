import { useState } from 'react';
import { useGetCategoriesQuery, useDeleteCategoryMutation } from '../../../entities/catalog/category/api/categoryApi';
import { useGetCatalogsQuery } from '../../../entities/catalog/catalogs/api/catalogApi';
import type { Category } from '../../../entities/catalog/category/model/types';
import { CreateCategoryModal } from './components/CreateCategoryModal';

export const CategoriesTable = () => {
  const [selectedCatalogId, setSelectedCatalogId] = useState<number | undefined>(undefined);
  const { data: categories = [], isLoading, isError } = useGetCategoriesQuery(
    selectedCatalogId ? { catalogId: selectedCatalogId } : undefined
  );
  const { data: catalogs = [] } = useGetCatalogsQuery();
  const [deleteCategory, { isLoading: isDeleting }] = useDeleteCategoryMutation();
  
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [showEditModal, setShowEditModal] = useState(false);
  const [categoryToEdit, setCategoryToEdit] = useState<Category | null>(null);

  const handleDeleteClick = (id: number) => {
    setCategoryToDelete(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!categoryToDelete) return;
    try {
      await deleteCategory(categoryToDelete).unwrap();
      setShowDeleteModal(false);
      setCategoryToDelete(null);
    } catch (error: unknown) {
      const errorData = (error as { data?: { message?: string } })?.data;
      const msg = errorData?.message || 'Error al eliminar categoría.';
      setErrorMsg(msg);
      setShowDeleteModal(false);
    }
  };

  if (isLoading) return <div className="p-8 font-headline font-bold uppercase tracking-widest">Cargando categorías...</div>;
  if (isError) return <div className="p-8 text-error font-headline font-bold uppercase tracking-widest">Error al cargar las categorías.</div>;

  return (
    <div className="bg-white shadow-sm border border-outline-variant rounded-lg overflow-hidden">
      <div className="p-4 border-b border-outline-variant/30 flex justify-end">
        <div className="w-64">
          <label className="block text-xs font-headline font-bold text-primary mb-1 uppercase tracking-wider">Filtrar por Catálogo</label>
          <select 
            className="w-full px-3 py-2 text-sm border border-outline-variant/50 rounded focus:ring-1 focus:ring-primary focus:border-primary bg-transparent uppercase"
            value={selectedCatalogId || ''}
            onChange={(e) => setSelectedCatalogId(e.target.value ? Number(e.target.value) : undefined)}
          >
            <option value="">TODOS LOS CATÁLOGOS</option>
            {catalogs.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>
      </div>
      {errorMsg && (
        <div className="bg-error/10 border-b border-error text-error px-6 py-4 text-sm font-bold flex justify-between items-center">
          <span>{errorMsg}</span>
          <button onClick={() => setErrorMsg(null)} className="material-symbols-outlined text-sm hover:opacity-70">close</button>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-surface-container-lowest text-[10px] font-headline font-bold uppercase tracking-widest text-secondary border-b border-outline-variant/50">
            <tr>
              <th className="px-6 py-4">ID</th>
              <th className="px-6 py-4">CATÁLOGO</th>
              <th className="px-6 py-4">NOMBRE</th>
              <th className="px-6 py-4">SLUG</th>
              <th className="px-6 py-4">PREFIJO</th>
              <th className="px-6 py-4 text-right">ACCIONES</th>
            </tr>
          </thead>
          <tbody>
            {categories.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-secondary font-headline font-medium uppercase text-sm">
                  No hay categorías registradas.
                </td>
              </tr>
            ) : (
              categories.map((category) => (
                <tr key={category.id} className="border-b border-outline-variant/30 hover:bg-surface-container-lowest/50 transition-colors">
                  <td className="px-6 py-4 font-headline font-medium uppercase text-xs">{category.id}</td>
                  <td className="px-6 py-4 text-secondary text-xs uppercase font-medium">{category.catalog_name || '-'}</td>
                  <td className="px-6 py-4 font-headline font-medium uppercase text-xs">{category.name}</td>
                  <td className="px-6 py-4 text-secondary text-xs uppercase">{category.slug}</td>
                  <td className="px-6 py-4 font-bold text-xs">{category.prefix || '-'}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-3">
                      <button 
                        type="button"
                        onClick={() => {
                          setCategoryToEdit(category);
                          setShowEditModal(true);
                        }}
                        className="text-secondary hover:text-black transition-colors flex items-center justify-center w-8 h-8 rounded hover:bg-surface-container"
                        title="Editar Categoría"
                      >
                        <span className="material-symbols-outlined text-[18px]">edit</span>
                      </button>
                      <button 
                        type="button"
                        onClick={() => handleDeleteClick(category.id)}
                        className="text-secondary hover:text-error transition-colors flex items-center justify-center w-8 h-8 rounded hover:bg-error/10"
                        title="Eliminar Categoría"
                      >
                        <span className="material-symbols-outlined text-[18px]">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white p-8 max-w-md w-full shadow-2xl border-t-4 border-error">
            <h3 className="text-xl font-headline font-bold text-[#160000] mb-4 uppercase tracking-tighter">¿ELIMINAR CATEGORÍA?</h3>
            <p className="text-sm text-secondary mb-8 leading-relaxed">
              ¿Estás seguro de que deseas eliminar permanentemente esta categoría? Esto podría afectar a los productos asociados.
            </p>
            <div className="flex gap-4 justify-end">
              <button 
                type="button" 
                onClick={() => setShowDeleteModal(false)}
                className="px-6 py-3 border border-outline text-[11px] font-headline font-bold uppercase tracking-widest hover:bg-surface-container transition-colors"
              >
                CANCELAR
              </button>
              <button 
                type="button" 
                onClick={confirmDelete}
                disabled={isDeleting}
                className="px-6 py-3 bg-error text-white text-[11px] font-headline font-bold uppercase tracking-widest hover:bg-error/90 transition-colors disabled:opacity-50 flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-sm">delete_forever</span>
                {isDeleting ? 'ELIMINANDO...' : 'SÍ, ELIMINAR'}
              </button>
            </div>
          </div>
        </div>
      )}

      {showEditModal && (
        <CreateCategoryModal 
          onClose={() => setShowEditModal(false)} 
          editingCategory={categoryToEdit} 
        />
      )}
    </div>
  );
};
