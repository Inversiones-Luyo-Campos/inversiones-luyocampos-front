import { useState } from 'react';
import {
  useGetProductsPaginatedQuery,
  useDeleteProductMutation,
} from '../../../entities/catalog/product/api/productApi';
import type { Product } from '../../../entities/catalog/product/model/types';
import { useGetCategoriesQuery } from '../../../entities/catalog/category/api/categoryApi';
import { StockAdjustmentModal } from '../../admin-inventory/ui/StockAdjustmentModal';
import { Pagination } from '../../../shared/ui/Pagination';
import { Link } from 'react-router-dom';

const PRODUCTS_PER_PAGE = 12;

export const ProductsTable = () => {
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | 'ALL'>(
    'ALL',
  );

  const { data, isLoading, isError } = useGetProductsPaginatedQuery({
    page,
    limit: PRODUCTS_PER_PAGE,
    ...(searchTerm.trim() ? { name: searchTerm.trim() } : {}),
    ...(selectedCategoryId !== 'ALL' ? { categoryId: selectedCategoryId } : {}),
  });

  const products = data?.products || [];
  const totalItems = Number(data?.meta?.total ?? products.length);
  const totalPages = Math.max(1, Math.ceil(totalItems / PRODUCTS_PER_PAGE));

  const { data: categories } = useGetCategoriesQuery();
  const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation();
  
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState<number | null>(null);
  const [productToAdjust, setProductToAdjust] = useState<Product | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const filteredProducts = products;

  const handleDeleteClick = (id: number) => {
    setProductToDelete(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!productToDelete) return;
    try {
      await deleteProduct(productToDelete).unwrap();
      setShowDeleteModal(false);
      setProductToDelete(null);
    } catch (error: unknown) {
      const errorData = (error as { data?: { message?: string } })?.data;
      const msg = errorData?.message || 'Error al eliminar producto. Por favor, inténtelo de nuevo.';
      setErrorMsg(msg);
      setShowDeleteModal(false);
    }
  };

  if (isLoading) return <div className="p-8 font-headline font-bold uppercase tracking-widest">Cargando inventario...</div>;
  if (isError) return <div className="p-8 text-error font-headline font-bold uppercase tracking-widest">Error al cargar el inventario.</div>;

  return (
    <div className="bg-white shadow-sm border border-outline-variant">
      {errorMsg && (
        <div className="bg-error/10 border-b border-error text-error px-6 py-4 text-sm font-bold flex justify-between items-center">
          <span>{errorMsg}</span>
          <button onClick={() => setErrorMsg(null)} className="material-symbols-outlined text-sm hover:opacity-70">close</button>
        </div>
      )}

      {/* TOOLBAR BUSQUEDA Y FILTROS */}
      <div className="p-4 border-b border-outline-variant flex flex-col md:flex-row gap-4 justify-between items-center bg-surface-container-lowest">
        <div className="relative w-full md:w-96">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary text-[20px]">search</span>
          <input 
            type="text" 
            placeholder="Buscar por nombre o código..." 
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(1);
            }}
            className="w-full pl-10 pr-4 py-2 border border-outline-variant bg-white text-xs font-headline uppercase tracking-wide focus:outline-none focus:border-primary transition-colors"
          />
        </div>
        <div className="w-full md:w-64">
          <select 
            value={selectedCategoryId}
            onChange={(e) => {
              setSelectedCategoryId(e.target.value === 'ALL' ? 'ALL' : Number(e.target.value));
              setPage(1);
            }}
            className="w-full px-4 py-2 border border-outline-variant bg-white text-xs font-headline uppercase tracking-wide focus:outline-none focus:border-primary transition-colors cursor-pointer"
          >
            <option value="ALL">TODAS LAS CATEGORÍAS</option>
            {categories?.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Contenedor de la Tabla */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-surface-container-lowest text-[10px] font-headline font-bold uppercase tracking-widest text-secondary border-b border-outline-variant/50">
            <tr>
              <th className="px-6 py-4">FOTO</th>
              <th className="px-6 py-4">CÓDIGO</th>
              <th className="px-6 py-4">NOMBRE</th>
              <th className="px-6 py-4">CATEGORÍA</th>
              <th className="px-6 py-4">STOCK TOTAL</th>
              <th className="px-6 py-4 text-right">ACCIONES</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-secondary font-headline font-medium uppercase text-sm">
                  {products.length === 0 ? 'No hay productos registrados en el inventario.' : 'No se encontraron productos con esos filtros.'}
                </td>
              </tr>
            ) : (
              filteredProducts.map((product) => {
                const totalStock = product.variants?.reduce((sum, v) => sum + (v.stock || 0), 0) || 0;
                const mainImage = product.images?.find(img => img.color === null)?.url || product.images?.[0]?.url || 'https://via.placeholder.com/40x40?text=No+Img';
                const categoryName = categories?.find(c => c.id === product.categoryId)?.name || '-';
                
                return (
                  <tr key={product.id} className="border-b border-outline-variant/30 hover:bg-surface-container-lowest/50 transition-colors">
                    <td className="px-6 py-3">
                      <div className="w-10 h-10 border border-outline-variant bg-surface-dim flex items-center justify-center overflow-hidden">
                        <img src={mainImage} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                    </td>
                    <td className="px-6 py-4 font-headline font-medium uppercase text-xs">{product.code}</td>
                    <td className="px-6 py-4 font-headline font-medium uppercase text-xs">{product.name}</td>
                    <td className="px-6 py-4 text-secondary text-xs uppercase">{categoryName}</td>
                    <td className="px-6 py-4 font-bold text-xs">{totalStock}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <button 
                          type="button"
                          onClick={() => setProductToAdjust(product as Product)}
                          className="text-secondary hover:text-[#160000] transition-colors flex items-center justify-center w-8 h-8 rounded hover:bg-surface-container"
                          title="Ajustar Inventario"
                        >
                          <span className="material-symbols-outlined text-[18px]">inventory</span>
                        </button>
                        <Link 
                          to={`/admin/productos/editar/${product.id}`}
                          className="text-secondary hover:text-primary transition-colors flex items-center justify-center w-8 h-8 rounded hover:bg-surface-container"
                          title="Editar Producto"
                        >
                          <span className="material-symbols-outlined text-[18px]">edit</span>
                        </Link>
                        <button 
                          type="button"
                          onClick={() => handleDeleteClick(product.id!)}
                          className="text-secondary hover:text-error transition-colors flex items-center justify-center w-8 h-8 rounded hover:bg-error/10"
                          title="Eliminar Producto"
                        >
                          <span className="material-symbols-outlined text-[18px]">delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        totalItems={totalItems}
        onPageChange={setPage}
        itemLabel="PRODUCTOS"
      />

      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white p-8 max-w-md w-full shadow-2xl border-t-4 border-error">
            <h3 className="text-xl font-headline font-bold text-[#160000] mb-4 uppercase tracking-tighter">¿ELIMINAR PRODUCTO?</h3>
            <p className="text-sm text-secondary mb-8 leading-relaxed">
              ¿Estás seguro de que deseas eliminar permanentemente este producto y todos sus datos asociados? Esta acción no se puede deshacer.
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

      {productToAdjust && (
        <StockAdjustmentModal 
          product={productToAdjust} 
          onClose={() => setProductToAdjust(null)} 
        />
      )}
    </div>
  );
};
