import { useState } from 'react';
import {
  useGetCatalogsQuery,
  useDeleteCatalogMutation,
} from '../../../entities/catalog/catalogs/api/catalogApi';
import type { Catalog } from '../../../entities/catalog/catalogs/model/types';
import { CatalogModal } from './components/CatalogModal';

export const CatalogsTable = () => {
  const { data: catalogs = [], isLoading, isError } = useGetCatalogsQuery();
  const [deleteCatalog, { isLoading: isDeleting }] = useDeleteCatalogMutation();

  const [catalogToEdit, setCatalogToEdit] = useState<Catalog | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [catalogToDelete, setCatalogToDelete] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const confirmDelete = async () => {
    if (!catalogToDelete) return;
    try {
      await deleteCatalog(catalogToDelete).unwrap();
      setCatalogToDelete(null);
    } catch (error: unknown) {
      const errorData = (error as { data?: { message?: string } })?.data;
      setErrorMsg(
        errorData?.message ||
          'No se pudo eliminar el catálogo. Verifique que no tenga categorías o productos asociados.',
      );
      setCatalogToDelete(null);
    }
  };

  if (isLoading) {
    return (
      <div className="p-8 font-headline font-bold uppercase tracking-widest">
        Cargando catálogos...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-8 text-error font-headline font-bold uppercase tracking-widest">
        Error al cargar los catálogos.
      </div>
    );
  }

  return (
    <div className="bg-white shadow-sm border border-outline-variant rounded-lg overflow-hidden">
      {errorMsg && (
        <div className="bg-error/10 border-b border-error text-error px-6 py-4 text-sm font-bold flex justify-between items-center">
          <span>{errorMsg}</span>
          <button
            onClick={() => setErrorMsg(null)}
            className="material-symbols-outlined text-sm hover:opacity-70"
          >
            close
          </button>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-surface-container-lowest text-[10px] font-headline font-bold uppercase tracking-widest text-secondary border-b border-outline-variant/50">
            <tr>
              <th className="px-6 py-4">ID</th>
              <th className="px-6 py-4">NOMBRE</th>
              <th className="px-6 py-4">SLUG</th>
              <th className="px-6 py-4">DESCRIPCIÓN</th>
              <th className="px-6 py-4">ESTADO</th>
              <th className="px-6 py-4 text-right">ACCIONES</th>
            </tr>
          </thead>
          <tbody>
            {catalogs.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-6 py-8 text-center text-secondary font-headline font-medium uppercase text-sm"
                >
                  No hay catálogos registrados.
                </td>
              </tr>
            ) : (
              catalogs.map((catalog) => (
                <tr
                  key={catalog.id}
                  className="border-b border-outline-variant/30 hover:bg-surface-container-lowest/50 transition-colors"
                >
                  <td className="px-6 py-4 font-headline font-medium text-xs">
                    {catalog.id}
                  </td>
                  <td className="px-6 py-4 font-headline font-bold uppercase text-xs">
                    {catalog.name}
                  </td>
                  <td className="px-6 py-4 text-secondary text-xs font-mono">
                    {catalog.slug}
                  </td>
                  <td className="px-6 py-4 text-secondary text-xs max-w-xs truncate">
                    {catalog.description || '-'}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-0.5 text-[10px] font-headline font-bold uppercase tracking-widest ${
                        catalog.isActive !== false
                          ? 'bg-green-100 text-green-800'
                          : 'bg-zinc-200 text-zinc-700'
                      }`}
                    >
                      {catalog.isActive !== false ? 'ACTIVO' : 'INACTIVO'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setCatalogToEdit(catalog);
                          setShowEditModal(true);
                        }}
                        className="text-secondary hover:text-black transition-colors flex items-center justify-center w-8 h-8 rounded hover:bg-surface-container"
                        title="Editar Catálogo"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          edit
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setCatalogToDelete(catalog.id)}
                        className="text-secondary hover:text-error transition-colors flex items-center justify-center w-8 h-8 rounded hover:bg-error/10"
                        title="Eliminar Catálogo"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          delete
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {catalogToDelete !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white p-8 max-w-md w-full shadow-2xl border-t-4 border-error">
            <h3 className="text-xl font-headline font-bold text-[#160000] mb-4 uppercase tracking-tighter">
              ¿ELIMINAR CATÁLOGO?
            </h3>
            <p className="text-sm text-secondary mb-8 leading-relaxed">
              ¿Estás seguro de que deseas eliminar permanentemente este
              catálogo? Si tiene categorías o productos asociados, la operación
              será bloqueada.
            </p>
            <div className="flex gap-4 justify-end">
              <button
                type="button"
                onClick={() => setCatalogToDelete(null)}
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
                <span className="material-symbols-outlined text-sm">
                  delete_forever
                </span>
                {isDeleting ? 'ELIMINANDO...' : 'SÍ, ELIMINAR'}
              </button>
            </div>
          </div>
        </div>
      )}

      {showEditModal && (
        <CatalogModal
          onClose={() => {
            setShowEditModal(false);
            setCatalogToEdit(null);
          }}
          editingCatalog={catalogToEdit}
        />
      )}
    </div>
  );
};
