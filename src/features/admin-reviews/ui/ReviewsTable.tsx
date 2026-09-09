import { useState } from 'react';
import { useGetAllAdminReviewsQuery, useDeleteAdminReviewMutation } from '@/entities/review/api/reviewApi';
import { useGetProductsQuery } from '@/entities/catalog/product/api/productApi';

export const ReviewsTable = () => {
  const [selectedProductId, setSelectedProductId] = useState<number | undefined>(undefined);
  const [sortOrder, setSortOrder] = useState<string | undefined>(undefined);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [reviewToDelete, setReviewToDelete] = useState<number | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  
  const { data: products = [] } = useGetProductsQuery();
  const { data: reviews = [], isLoading } = useGetAllAdminReviewsQuery(
    { 
      productId: selectedProductId,
      sort: sortOrder 
    }
  );
  const [deleteReview] = useDeleteAdminReviewMutation();

  const handleDeleteClick = (id: number) => {
    setDeleteError('');
    setReviewToDelete(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!reviewToDelete) return;
    setDeleteError('');
    try {
      await deleteReview(reviewToDelete).unwrap();
      setShowDeleteModal(false);
      setReviewToDelete(null);
    } catch {
      setDeleteError('Error al eliminar la reseña. Por favor, inténtelo de nuevo.');
    }
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.id.toString().includes(searchTerm)
  );

  const selectedProduct = products.find(p => p.id === selectedProductId);

  if (isLoading) {
    return <div className="text-center py-12 text-outline font-headline tracking-widest text-sm uppercase">Cargando reseñas...</div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row justify-end gap-4">
        <select 
          className="bg-white border border-outline-variant p-2 text-sm text-black font-headline uppercase tracking-widest min-w-[200px]"
          value={sortOrder || ''}
          onChange={(e) => setSortOrder(e.target.value || undefined)}
        >
          <option value="">MÁS RECIENTES</option>
          <option value="rating_desc">MEJORES CALIFICADAS</option>
          <option value="rating_asc">PEORES CALIFICADAS</option>
        </select>
        
        <div className="relative min-w-[250px]">
          <div 
            className="bg-white border border-outline-variant p-2 text-sm text-black font-headline uppercase tracking-widest cursor-pointer flex justify-between items-center"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <span className="truncate pr-2">
              {selectedProductId && selectedProduct 
                ? `${selectedProduct.name} (ID: ${selectedProduct.id})` 
                : 'TODOS LOS PRODUCTOS'}
            </span>
            <span className="material-symbols-outlined text-[18px]">
              {isDropdownOpen ? 'expand_less' : 'expand_more'}
            </span>
          </div>
          
          {isDropdownOpen && (
            <div className="absolute top-full left-0 right-0 z-50 bg-white border border-outline-variant mt-1 shadow-lg max-h-60 flex flex-col">
              <div className="p-2 border-b border-outline-variant sticky top-0 bg-white">
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-2 top-1/2 -translate-y-1/2 text-[16px] text-secondary">search</span>
                  <input
                    type="text"
                    placeholder="Buscar producto..."
                    className="w-full pl-8 pr-2 py-1.5 text-xs border border-outline-variant outline-none focus:border-black"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              </div>
              <div className="overflow-y-auto">
                <div 
                  className={`p-2 text-xs cursor-pointer hover:bg-surface-container-lowest font-headline uppercase tracking-widest ${!selectedProductId ? 'bg-surface-container-low font-bold' : ''}`}
                  onClick={() => {
                    setSelectedProductId(undefined);
                    setIsDropdownOpen(false);
                    setSearchTerm('');
                  }}
                >
                  TODOS LOS PRODUCTOS
                </div>
                {filteredProducts.length === 0 ? (
                  <div className="p-3 text-xs text-secondary text-center italic">No se encontraron productos</div>
                ) : (
                  filteredProducts.map(p => (
                    <div 
                      key={p.id}
                      className={`p-2 text-xs cursor-pointer hover:bg-surface-container-lowest font-headline uppercase tracking-widest border-t border-outline-variant/30 ${selectedProductId === p.id ? 'bg-surface-container-low font-bold' : ''}`}
                      onClick={() => {
                        setSelectedProductId(Number(p.id));
                        setIsDropdownOpen(false);
                        setSearchTerm('');
                      }}
                    >
                      {p.name} <span className="text-secondary normal-case">(ID: {p.id})</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="bg-white border border-outline-variant/30 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-container-lowest border-b border-outline-variant/30">
              <th className="p-4 text-xs font-bold text-black uppercase tracking-wider w-24 text-center">ID</th>
              <th className="p-4 text-xs font-bold text-black uppercase tracking-wider">Producto ID</th>
              <th className="p-4 text-xs font-bold text-black uppercase tracking-wider">Cliente</th>
              <th className="p-4 text-xs font-bold text-black uppercase tracking-wider text-center">Calificación</th>
              <th className="p-4 text-xs font-bold text-black uppercase tracking-wider w-1/3">Comentario</th>
              <th className="p-4 text-xs font-bold text-black uppercase tracking-wider text-center">Fecha</th>
              <th className="p-4 text-xs font-bold text-black uppercase tracking-wider text-center w-24">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/20">
            {reviews.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-12 text-center text-outline font-headline tracking-widest text-sm uppercase">
                  NO HAY RESEÑAS REGISTRADAS
                </td>
              </tr>
            ) : (
              reviews.map((review) => (
                <tr key={review.id} className="hover:bg-surface-container-lowest/50 transition-colors">
                  <td className="p-4 text-sm font-medium text-black text-center">#{review.id}</td>
                  <td className="p-4 text-sm text-secondary">
                    {review.product ? (
                      <div className="flex items-center gap-3">
                        {review.product.images && review.product.images.length > 0 ? (
                          <img src={review.product.images.find(img => img.color === null)?.url || review.product.images[0].url} alt={review.product.name} className="w-10 h-10 object-cover rounded bg-surface-container-low" />
                        ) : (
                          <div className="w-10 h-10 rounded bg-surface-container-highest flex items-center justify-center">
                            <span className="material-symbols-outlined text-outline-variant text-[16px]">image</span>
                          </div>
                        )}
                        <div className="flex flex-col">
                          <span className="font-bold text-black text-xs truncate max-w-[150px] uppercase tracking-wider">{review.product.name}</span>
                          <span className="text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded w-fit uppercase font-bold tracking-widest mt-1">
                            PROD-{review.productId}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <span className="bg-primary/5 text-primary px-2 py-1 rounded text-xs font-bold uppercase tracking-wider">
                        PROD-{review.productId}
                      </span>
                    )}
                  </td>
                  <td className="p-4 text-sm text-black">
                    <div className="flex flex-col">
                      <span className="font-bold uppercase text-xs tracking-wider">
                        {review.customer ? `${review.customer.firstName} ${review.customer.lastName}` : (review.customerName || `Cliente #${review.customerId}`)}
                      </span>
                      {review.customer && (
                        <span className="text-[10px] text-secondary truncate max-w-[120px]">{review.customer.email}</span>
                      )}
                      <span className="text-[9px] text-outline uppercase tracking-wider mt-0.5">ID: {review.customerId}</span>
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex justify-center gap-0.5 text-[#D4AF37]">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span key={star} className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: `'FILL' ${review.rating >= star ? 1 : 0}` }}>
                          star
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="p-4 text-sm text-secondary italic">
                    {review.comment ? `"${review.comment}"` : '-'}
                  </td>
                  <td className="p-4 text-sm text-secondary text-center">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-4 text-center">
                    <button 
                      onClick={() => handleDeleteClick(review.id)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50 w-8 h-8 flex items-center justify-center rounded transition-colors"
                      title="Eliminar reseña"
                    >
                      <span className="material-symbols-outlined text-sm">delete</span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      </div>

      {showDeleteModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white p-8 max-w-md w-full shadow-2xl border-t-4 border-error">
            <h3 className="text-xl font-headline font-bold text-[#160000] mb-4 uppercase tracking-tighter">¿ELIMINAR RESEÑA?</h3>
            <p className="text-sm text-secondary mb-8 leading-relaxed">
              ¿Estás seguro de que deseas eliminar permanentemente esta reseña? Esta acción no se puede deshacer.
            </p>
            {deleteError && (
              <div className="mb-6 p-4 bg-error/10 border-l-4 border-error text-error text-xs font-bold">
                {deleteError}
              </div>
            )}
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
                className="px-6 py-3 bg-error text-white text-[11px] font-headline font-bold uppercase tracking-widest hover:bg-error/90 transition-colors flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-sm">delete_forever</span>
                SÍ, ELIMINAR
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
