import { useState } from 'react';
import { useGetAdminBrandsQuery, useDeleteBrandMutation } from '../../../entities/catalog/brand/api/brandApi';
import type { Brand } from '../../../entities/catalog/brand/model/types';
import { BrandModal } from './components/BrandModal';

export const BrandsTable = () => {
  const { data: brands = [], isLoading, isError } = useGetAdminBrandsQuery();
  const [deleteBrand, { isLoading: isDeleting }] = useDeleteBrandMutation();
  
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [brandToDelete, setBrandToDelete] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [showEditModal, setShowEditModal] = useState(false);
  const [brandToEdit, setBrandToEdit] = useState<Brand | null>(null);

  const [zoomImage, setZoomImage] = useState<string | null>(null);

  const handleDeleteClick = (id: number) => {
    setBrandToDelete(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!brandToDelete) return;
    try {
      await deleteBrand(brandToDelete).unwrap();
      setShowDeleteModal(false);
      setBrandToDelete(null);
    } catch (error: unknown) {
      const errorData = (error as { data?: { message?: string } })?.data;
      const msg = errorData?.message || 'Error al eliminar marca.';
      setErrorMsg(msg);
      setShowDeleteModal(false);
    }
  };

  if (isLoading) return <div className="p-8 font-headline font-bold uppercase tracking-widest">Cargando marcas...</div>;
  if (isError) return <div className="p-8 text-error font-headline font-bold uppercase tracking-widest">Error al cargar las marcas.</div>;

  return (
    <div className="bg-white shadow-sm border border-outline-variant">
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
              <th className="px-6 py-4">FOTO</th>
              <th className="px-6 py-4">NOMBRE</th>
              <th className="px-6 py-4">SLUG</th>
              <th className="px-6 py-4">ESTADO</th>
              <th className="px-6 py-4 text-right">ACCIONES</th>
            </tr>
          </thead>
          <tbody>
            {brands.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-secondary font-headline font-medium uppercase text-sm">
                  No hay marcas registradas.
                </td>
              </tr>
            ) : (
              brands.map((brand) => (
                <tr key={brand.id} className="border-b border-outline-variant/30 hover:bg-surface-container-lowest/50 transition-colors">
                  <td className="px-6 py-4 font-headline font-medium uppercase text-xs">{brand.id}</td>
                  <td className="px-6 py-4">
                    {brand.imageUrl ? (
                      <img 
                        src={brand.imageUrl} 
                        alt={brand.name} 
                        onClick={() => setZoomImage(brand.imageUrl!)}
                        className="w-10 h-10 object-cover rounded shadow-sm border border-outline-variant cursor-pointer hover:opacity-80 transition-opacity" 
                        title="Ver foto completa"
                      />
                    ) : (
                      <div className="w-10 h-10 bg-surface-container flex items-center justify-center rounded border border-outline-variant/50">
                        <span className="material-symbols-outlined text-secondary/50 text-sm">image</span>
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 font-headline font-medium uppercase text-xs">{brand.name}</td>
                  <td className="px-6 py-4 text-secondary text-xs uppercase">{brand.slug}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-widest rounded-sm ${brand.isActive ? 'bg-[#e6f4ea] text-[#1e8e3e]' : 'bg-[#fce8e6] text-[#d93025]'}`}>
                      {brand.isActive ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-3">
                      <button 
                        type="button"
                        onClick={() => {
                          setBrandToEdit(brand);
                          setShowEditModal(true);
                        }}
                        className="text-secondary hover:text-black transition-colors flex items-center justify-center w-8 h-8 rounded hover:bg-surface-container"
                        title="Editar Marca"
                      >
                        <span className="material-symbols-outlined text-[18px]">edit</span>
                      </button>
                      <button 
                        type="button"
                        onClick={() => handleDeleteClick(brand.id)}
                        className="text-secondary hover:text-error transition-colors flex items-center justify-center w-8 h-8 rounded hover:bg-error/10"
                        title="Eliminar Marca"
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
            <h3 className="text-xl font-headline font-bold text-[#160000] mb-4 uppercase tracking-tighter">¿ELIMINAR MARCA?</h3>
            <p className="text-sm text-secondary mb-8 leading-relaxed">
              ¿Estás seguro de que deseas eliminar permanentemente esta marca? Esto podría afectar a los productos asociados si existen.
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
        <BrandModal 
          onClose={() => setShowEditModal(false)} 
          editingBrand={brandToEdit} 
        />
      )}

      {zoomImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm cursor-pointer"
          onClick={() => setZoomImage(null)}
        >
          <div className="relative max-w-4xl max-h-screen p-4 flex flex-col items-center justify-center">
            <button 
              className="absolute top-0 right-0 bg-white text-black rounded-full p-2 m-4 hover:bg-gray-200 transition-colors shadow-lg flex items-center justify-center"
              onClick={() => setZoomImage(null)}
              title="Cerrar"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <img 
              src={zoomImage} 
              alt="Zoomed Brand" 
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl border-4 border-white/10" 
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the image itself
            />
          </div>
        </div>
      )}
    </div>
  );
};
