import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useCreateTicketMutation } from '../../../entities/ticket/api/ticketApi';
import { useUploadImageMutation } from '../../../shared/api/uploadApi';
import type { PreferredSolution } from '../../../entities/ticket/model/types';
import type { OrderItem } from '../../../entities/sales/order/model/types';

const ticketSchema = z.object({
  reason: z.string().min(10, 'El motivo debe tener al menos 10 caracteres'),
  preferredSolution: z.enum(['CAMBIO', 'REEMBOLSO']),
});

type TicketFormValues = z.infer<typeof ticketSchema>;

interface CreateTicketModalProps {
  orderId: number;
  items: OrderItem[];
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function CreateTicketModal({ orderId, items, isOpen, onClose, onSuccess }: CreateTicketModalProps) {
  const [createTicket] = useCreateTicketMutation();
  const [uploadImage] = useUploadImageMutation();
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [selectedItems, setSelectedItems] = useState<number[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<TicketFormValues>({
    resolver: zodResolver(ticketSchema),
    defaultValues: {
      preferredSolution: 'CAMBIO',
    }
  });

  if (!isOpen) return null;

  const onSubmit = async (data: TicketFormValues) => {
    try {
      setErrorMsg('');

      let evidenceUrl = '';
      if (file) {
        setIsUploading(true);
        const res = await uploadImage(file).unwrap();
        evidenceUrl = res.data.url;
        setIsUploading(false);
      }

      await createTicket({
        orderId,
        reason: data.reason,
        preferredSolution: data.preferredSolution as PreferredSolution,
        evidenceUrl: evidenceUrl || undefined,
        returnedItemIds: selectedItems.length > 0 ? selectedItems : undefined,
      }).unwrap();

      reset();
      setFile(null);
      setSelectedItems([]);
      onSuccess();
    } catch (err: unknown) {
      setIsUploading(false);
      const error = err as { data?: { message?: string | string[]; error?: { message?: string } }; message?: string };
      let finalMessage = 'Error al crear la solicitud';
      
      if (error?.data?.error?.message) {
        finalMessage = error.data.error.message;
      } else if (error?.data?.message) {
        finalMessage = Array.isArray(error.data.message) ? error.data.message[0] : error.data.message;
      } else if (error?.message) {
        finalMessage = error.message;
      }
      
      setErrorMsg(finalMessage);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="bg-surface w-full max-w-lg rounded-xl shadow-2xl p-6 md:p-8 relative max-h-[90vh] overflow-y-auto">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-secondary hover:text-on-surface"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
        
        <h2 className="text-2xl font-display font-bold mb-2">Solicitar Devolución</h2>
        <p className="text-secondary text-sm mb-6">Pedido #{orderId}</p>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
          
          <div>
            <label className="block text-sm font-semibold mb-2">Productos a devolver (Opcional)</label>
            <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
              {items
                .filter((item): item is OrderItem & { productId: number } => item.productId !== null)
                .map(item => (
                <label key={item.id} className="flex items-center gap-3 p-3 border border-outline-variant/30 rounded-lg cursor-pointer hover:bg-surface-container/30 transition-colors">
                  <input 
                    type="checkbox" 
                    className="w-4 h-4 accent-primary" 
                    checked={selectedItems.includes(item.productId)} 
                    onChange={() => {
                      setSelectedItems(prev => prev.includes(item.productId) ? prev.filter(id => id !== item.productId) : [...prev, item.productId]);
                    }} 
                  />
                  <div className="flex-1 text-sm">
                    <p className="font-semibold">{item.productName || item.variantSku || 'Producto'}</p>
                    <p className="text-secondary text-xs">Cant: {item.quantity}</p>
                  </div>
                </label>
              ))}
            </div>
            <p className="text-xs text-secondary mt-2">* Si no seleccionas ninguno, se solicitará devolver toda la orden.</p>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">¿Cuál es el motivo?</label>
            <textarea
              {...register('reason')}
              className="w-full bg-surface-container/30 border border-outline-variant/50 rounded-lg p-3 text-sm focus:border-primary outline-none transition-colors min-h-[100px]"
              placeholder="Explícanos por qué deseas devolver o cambiar el producto..."
            />
            {errors.reason && <p className="text-error text-xs mt-1">{errors.reason.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Solución preferida</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input type="radio" value="CAMBIO" {...register('preferredSolution')} className="accent-primary" />
                Cambio de producto
              </label>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input type="radio" value="REEMBOLSO" {...register('preferredSolution')} className="accent-primary" />
                Reembolso (Dinero)
              </label>
            </div>
            {errors.preferredSolution && <p className="text-error text-xs mt-1">{errors.preferredSolution.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Foto de evidencia (Opcional)</label>
            <input 
              type="file" 
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
            />
            <p className="text-xs text-secondary mt-1">Puedes subir una foto del producto (máx. 5MB).</p>
          </div>

          {errorMsg && (
            <div className="bg-error/10 text-error p-3 rounded text-sm text-center">
              {errorMsg}
            </div>
          )}

          <div className="mt-4 flex gap-3 justify-end">
            <button 
              type="button" 
              onClick={onClose}
              className="px-5 py-2 rounded font-semibold text-secondary hover:bg-surface-container transition-colors"
            >
              Cancelar
            </button>
            <button 
              type="submit" 
              disabled={isSubmitting || isUploading}
              className="px-5 py-2 rounded font-semibold bg-primary text-on-primary hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              {isUploading ? 'Subiendo foto...' : isSubmitting ? 'Enviando...' : 'Enviar Solicitud'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
