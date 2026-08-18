import { useState } from 'react';
import { useCreateReviewMutation } from '../../../entities/review/api/reviewApi';

interface CreateReviewModalProps {
  productId: number;
  isOpen: boolean;
  onClose: () => void;
}

export const CreateReviewModal = ({ productId, isOpen, onClose }: CreateReviewModalProps) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  const [createReview, { isLoading }] = useCreateReviewMutation();

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setErrorMsg(null);
      await createReview({ productId, rating, comment }).unwrap();
      onClose();
    } catch (err: unknown) {
      const errorObj = err as { data?: { message?: string } };
      setErrorMsg(errorObj.data?.message || 'Error al enviar la reseña');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white p-8 max-w-md w-full shadow-2xl border-t-4 border-black relative">
        <button onClick={onClose} className="absolute top-6 right-6 text-secondary hover:text-black transition-colors">
          <span className="material-symbols-outlined">close</span>
        </button>
        <h3 className="text-xl font-headline font-bold text-[#160000] mb-2 uppercase tracking-tighter">
          CALIFICAR PRODUCTO
        </h3>
        <p className="text-xs text-secondary mb-6 leading-relaxed">
          Comparte tu experiencia con otros clientes.
        </p>

        {errorMsg && (
          <div className="bg-error/10 border-l-4 border-error text-error px-4 py-2 mb-6 text-[11px] font-bold uppercase tracking-wide">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-col items-center gap-2 mb-4">
            <span className="text-[10px] font-headline font-bold text-[#160000] uppercase tracking-widest">Puntuación</span>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="transition-colors"
                >
                  <span 
                    className="material-symbols-outlined text-3xl"
                    style={{ 
                      fontVariationSettings: rating >= star ? "'FILL' 1" : "'FILL' 0",
                      color: rating >= star ? '#fbbf24' : '#e5e7eb'
                    }}
                  >
                    star
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-headline font-bold text-[#160000] uppercase tracking-widest mb-2">
              Comentario (Opcional)
            </label>
            <textarea
              className="w-full bg-surface-container-lowest border border-outline-variant p-3 text-sm focus:outline-none focus:border-black resize-none h-24"
              placeholder="¿Qué te pareció la calidad? ¿El tamaño es correcto?"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
          </div>

          <div className="pt-4 border-t border-outline-variant">
            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full py-4 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-black/90 transition-colors disabled:opacity-50"
            >
              {isLoading ? 'ENVIANDO...' : 'ENVIAR RESEÑA'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
