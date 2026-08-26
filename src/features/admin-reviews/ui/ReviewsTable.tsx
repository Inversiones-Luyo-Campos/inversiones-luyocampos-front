import { useState } from 'react';
import { useGetAllAdminReviewsQuery, useDeleteAdminReviewMutation } from '@/entities/review/api/reviewApi';
import { useGetProductsQuery } from '@/entities/catalog/product/api/productApi';

export const ReviewsTable = () => {
  const [selectedProductId, setSelectedProductId] = useState<number | undefined>(undefined);
  const [sortOrder, setSortOrder] = useState<string | undefined>(undefined);
  const { data: products = [] } = useGetProductsQuery();
  const { data: reviews = [], isLoading } = useGetAllAdminReviewsQuery(
    { 
      productId: selectedProductId,
      sort: sortOrder 
    }
  );
  const [deleteReview] = useDeleteAdminReviewMutation();

  const handleDelete = async (id: number) => {
    if (window.confirm('¿Estás seguro de eliminar esta reseña? Esta acción no se puede deshacer.')) {
      try {
        await deleteReview(id).unwrap();
        // The RTK Query slice handles invalidation, so the list updates automatically
      } catch {
        alert('Error al eliminar la reseña');
      }
    }
  };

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
        
        <select 
          className="bg-white border border-outline-variant p-2 text-sm text-black font-headline uppercase tracking-widest min-w-[250px]"
          value={selectedProductId || ''}
          onChange={(e) => setSelectedProductId(e.target.value ? Number(e.target.value) : undefined)}
        >
          <option value="">TODOS LOS PRODUCTOS</option>
          {products.map(p => (
            <option key={p.id} value={p.id}>{p.name} (ID: {p.id})</option>
          ))}
        </select>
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
                        {review.product.imageUrls && review.product.imageUrls[0] ? (
                          <img src={review.product.imageUrls[0]} alt={review.product.name} className="w-10 h-10 object-cover rounded bg-surface-container-low" />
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
                      onClick={() => handleDelete(review.id)}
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
    </div>
  );
};
