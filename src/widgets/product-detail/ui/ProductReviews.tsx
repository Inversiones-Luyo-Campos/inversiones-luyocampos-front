import { useState } from 'react';
import { useGetProductReviewsQuery, useCreateReviewMutation } from '@/entities/review/api/reviewApi';
import { useSelector } from 'react-redux';
import type { RootState } from '@/app/store';

interface ProductReviewsProps {
  productId: number;
}

export const ProductReviews = ({ productId }: ProductReviewsProps) => {
  const { data: reviews = [], isLoading } = useGetProductReviewsQuery({ productId });
  const [createReview, { isLoading: isCreating }] = useCreateReviewMutation();
  const isAuthenticated = useSelector((state: RootState) => !!state.auth.token);
  
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await createReview({ productId, rating, comment }).unwrap();
      setShowForm(false);
      setComment('');
      setRating(5);
    } catch {
      setError('Error al enviar la reseña. Intenta de nuevo.');
    }
  };

  return (
    <div className="py-6 px-4 bg-surface-container-lowest">
      {/* Header & Stats */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h3 className="text-lg font-serif font-bold text-primary">Opiniones de Clientes</h3>
          <p className="text-xs text-secondary mt-1">{reviews.length} reseñas en total</p>
        </div>
        
        {isAuthenticated && !showForm && (
          <button 
            onClick={() => setShowForm(true)}
            className="bg-primary text-white px-6 py-2 text-xs font-bold tracking-widest uppercase transition-colors hover:bg-on-surface"
          >
            Escribir una opinión
          </button>
        )}
        {!isAuthenticated && (
          <p className="text-xs text-secondary italic">Inicia sesión para dejar una opinión.</p>
        )}
      </div>

      {/* Formulario */}
      {showForm && (
        <form onSubmit={handleSubmit} className="mb-10 bg-surface-container-low p-6 border border-outline-variant/30">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-sm font-bold text-primary uppercase tracking-widest">Tu Calificación</h4>
            <button type="button" onClick={() => setShowForm(false)} className="text-secondary hover:text-primary">
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>
          
          <div className="flex gap-2 text-[#D4AF37] mb-6">
            {[1, 2, 3, 4, 5].map((star) => (
              <button 
                key={star} 
                type="button" 
                onClick={() => setRating(star)}
                className="hover:scale-110 transition-transform"
              >
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: `'FILL' ${rating >= star ? 1 : 0}` }}>
                  star
                </span>
              </button>
            ))}
          </div>

          <div className="mb-6">
            <label className="block text-xs font-bold text-secondary uppercase tracking-widest mb-2">Comentario (Opcional)</label>
            <textarea 
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full bg-white border border-outline-variant/50 p-4 text-sm focus:outline-none focus:border-primary resize-none h-24"
              placeholder="¿Qué te pareció este producto?"
            ></textarea>
          </div>

          {error && <p className="text-red-500 text-xs mb-4 font-medium">{error}</p>}

          <button 
            type="submit" 
            disabled={isCreating}
            className="w-full bg-primary text-white py-4 text-xs font-bold tracking-widest uppercase transition-colors hover:bg-on-surface disabled:opacity-50"
          >
            {isCreating ? 'Enviando...' : 'Enviar Opinión'}
          </button>
        </form>
      )}

      {/* Listado de Reseñas */}
      <div className="space-y-6">
        {isLoading ? (
          <p className="text-sm text-secondary text-center py-8">Cargando opiniones...</p>
        ) : reviews.length === 0 ? (
          <p className="text-sm text-secondary text-center py-8 italic border border-dashed border-outline-variant/50">
            Aún no hay opiniones para este producto. ¡Sé el primero en calificarlo!
          </p>
        ) : (
          reviews.map((review) => (
            <div key={review.id} className="border-b border-outline-variant/20 pb-6 last:border-0">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <span className="text-sm font-bold text-primary">{review.customerName || 'Cliente'}</span>
                  <span className="text-xs text-outline ml-3">{new Date(review.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex gap-0.5 text-[#D4AF37]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: `'FILL' ${review.rating >= star ? 1 : 0}` }}>
                      star
                    </span>
                  ))}
                </div>
              </div>
              {review.comment && (
                <p className="text-sm text-secondary leading-relaxed mt-2">{review.comment}</p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
