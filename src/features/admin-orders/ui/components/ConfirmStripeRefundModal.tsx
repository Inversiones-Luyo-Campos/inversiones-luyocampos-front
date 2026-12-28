import { useState } from 'react';
import { useRefundOrderMutation } from '../../../../entities/sales/order/api/orderApi';

interface ConfirmStripeRefundModalProps {
  orderId: number;
  onClose: () => void;
}

export const ConfirmStripeRefundModal = ({
  orderId,
  onClose,
}: ConfirmStripeRefundModalProps) => {
  const [refundOrder, { isLoading }] = useRefundOrderMutation();
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleRefund = async () => {
    try {
      await refundOrder(orderId).unwrap();
      setStatus('success');
      setMessage(
        'El reembolso de este pedido se ha enviado y procesado exitosamente en Stripe.',
      );
    } catch (error: unknown) {
      const errorData = (error as { data?: { message?: string } })?.data;
      setStatus('error');
      setMessage(
        errorData?.message || 'Error desconocido al conectar con Stripe.',
      );
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-white p-8 shadow-2xl max-w-md w-full border border-outline-variant">
        {status === 'idle' ? (
          <>
            <div className="flex items-center gap-4 text-red-600 mb-4">
              <span className="material-symbols-outlined text-4xl">warning</span>
              <h3 className="font-headline font-bold text-lg tracking-widest uppercase text-black">
                CONFIRMAR REEMBOLSO
              </h3>
            </div>
            <p className="text-secondary text-sm leading-relaxed mb-8">
              ¿Estás completamente seguro de que deseas reembolsar este pedido?
              Esta acción enviará una orden de devolución de dinero directamente
              a Stripe y <strong>es irreversible</strong>.
            </p>
            <div className="flex justify-end gap-4">
              <button
                onClick={onClose}
                className="px-6 py-3 border border-outline text-xs font-bold tracking-widest uppercase hover:bg-surface-container transition-colors"
              >
                CANCELAR
              </button>
              <button
                onClick={handleRefund}
                disabled={isLoading}
                className="px-6 py-3 bg-red-600 text-white text-xs font-bold tracking-widest uppercase hover:bg-red-700 transition-colors disabled:opacity-50"
              >
                {isLoading ? 'PROCESANDO...' : 'SÍ, REEMBOLSAR'}
              </button>
            </div>
          </>
        ) : status === 'success' ? (
          <>
            <div className="flex items-center gap-4 text-green-600 mb-4">
              <span className="material-symbols-outlined text-4xl">
                check_circle
              </span>
              <h3 className="font-headline font-bold text-lg tracking-widest uppercase text-black">
                REEMBOLSO EXITOSO
              </h3>
            </div>
            <p className="text-secondary text-sm leading-relaxed mb-8">
              {message}
            </p>
            <div className="flex justify-end">
              <button
                onClick={onClose}
                className="px-6 py-3 bg-black text-white text-xs font-bold tracking-widest uppercase hover:bg-gray-800 transition-colors"
              >
                ACEPTAR
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center gap-4 text-red-600 mb-4">
              <span className="material-symbols-outlined text-4xl">error</span>
              <h3 className="font-headline font-bold text-lg tracking-widest uppercase text-black">
                ERROR AL REEMBOLSAR
              </h3>
            </div>
            <p className="text-secondary text-sm leading-relaxed mb-8">
              {message}
            </p>
            <div className="flex justify-end gap-4">
              <button
                onClick={onClose}
                className="px-6 py-3 border border-outline text-xs font-bold tracking-widest uppercase hover:bg-surface-container transition-colors"
              >
                CERRAR
              </button>
              <button
                onClick={() => setStatus('idle')}
                className="px-6 py-3 bg-black text-white text-xs font-bold tracking-widest uppercase hover:bg-gray-800 transition-colors"
              >
                REINTENTAR
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
