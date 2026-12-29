import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useCreateManualReturnMutation } from '../../../entities/ticket/api/ticketApi';
import { useGetOrderByIdQuery } from '../../../entities/sales/order/api/orderApi';
import { orderApi } from '../../../entities/sales/order/api/orderApi';
import { productApi } from '../../../entities/catalog/product/api/productApi';
import { dashboardApi } from '../../../entities/analytics/dashboard/api/dashboardApi';
import { reportsApi } from '../../../entities/analytics/reports/api/reportsApi';
import { resolveOrderCustomerName } from '../../admin-orders/lib/orderHelpers';

interface CreateManualReturnModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

export const CreateManualReturnModal = ({
  onClose,
  onSuccess,
}: CreateManualReturnModalProps) => {
  const dispatch = useDispatch();
  const [createManualReturn, { isLoading: isSubmitting }] =
    useCreateManualReturnMutation();

  const [orderIdInput, setOrderIdInput] = useState('');
  const [preferredSolution, setPreferredSolution] = useState<
    'REEMBOLSO' | 'CAMBIO'
  >('REEMBOLSO');
  const [reason, setReason] = useState('');
  const [restoreStock, setRestoreStock] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const parsedOrderId = Number(orderIdInput);
  const isValidOrderId =
    orderIdInput.trim() !== '' &&
    !Number.isNaN(parsedOrderId) &&
    parsedOrderId > 0;

  const {
    data: orderPreview,
    isFetching: isLoadingOrder,
    isError: isOrderError,
  } = useGetOrderByIdQuery(parsedOrderId, { skip: !isValidOrderId });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!isValidOrderId) {
      setErrorMsg('Ingresa un ID de pedido válido.');
      return;
    }

    if (!reason.trim()) {
      setErrorMsg('Ingresa el motivo de la devolución.');
      return;
    }

    try {
      await createManualReturn({
        orderId: parsedOrderId,
        reason: reason.trim(),
        preferredSolution,
        restoreStock,
      }).unwrap();

      dispatch(orderApi.util.invalidateTags(['Order']));
      dispatch(productApi.util.invalidateTags(['Product']));
      dispatch(dashboardApi.util.invalidateTags(['Dashboard']));
      dispatch(reportsApi.util.invalidateTags(['Reports']));
      onSuccess();
      onClose();
    } catch (error: unknown) {
      const errData = (error as { data?: { message?: string } })?.data;
      setErrorMsg(
        errData?.message || 'No se pudo registrar la devolución manual.',
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white p-6 max-w-lg w-full shadow-2xl border-t-4 border-black">
        <div className="flex justify-between items-center mb-4 pb-3 border-b border-outline-variant/40">
          <div>
            <h3 className="text-lg font-headline font-bold uppercase tracking-tight">
              REGISTRAR DEVOLUCIÓN MANUAL
            </h3>
            <p className="text-[10px] font-headline text-secondary uppercase tracking-widest">
              ANULA EL PEDIDO EN MÉTRICAS Y REINGRESA STOCK
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-secondary hover:text-black"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 bg-error/10 border border-error text-error text-xs font-bold">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
              ID DEL PEDIDO *
            </label>
            <input
              type="number"
              min={1}
              required
              placeholder="Ej. 152"
              value={orderIdInput}
              onChange={(e) => setOrderIdInput(e.target.value)}
              className="w-full border border-outline-variant px-3 py-2 text-xs outline-none focus:border-black"
            />
            {isValidOrderId && isLoadingOrder && (
              <p className="text-[10px] text-secondary mt-1">
                Buscando pedido #{parsedOrderId}...
              </p>
            )}
            {isValidOrderId && isOrderError && !isLoadingOrder && (
              <p className="text-[10px] text-error font-bold mt-1">
                No se encontró el pedido #{parsedOrderId}.
              </p>
            )}
            {isValidOrderId && orderPreview && !isLoadingOrder && (
              <div className="mt-2 p-3 bg-surface-container-lowest border border-outline-variant/50 text-xs space-y-1">
                <div className="flex justify-between font-bold">
                  <span>
                    Cliente: {resolveOrderCustomerName(orderPreview)}
                  </span>
                  <span>
                    Total: S/ {Number(orderPreview.totalAmount).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-[11px] text-secondary">
                  <span>Estado actual: {orderPreview.status}</span>
                  <span>Items: {orderPreview.items?.length || 0}</span>
                </div>
              </div>
            )}
          </div>

          <div>
            <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
              TIPO DE DEVOLUCIÓN *
            </label>
            <select
              value={preferredSolution}
              onChange={(e) =>
                setPreferredSolution(e.target.value as 'REEMBOLSO' | 'CAMBIO')
              }
              className="w-full border border-outline-variant bg-white px-3 py-2 text-xs outline-none focus:border-black"
            >
              <option value="REEMBOLSO">
                REEMBOLSO / ANULACIÓN (Pasa pedido a REEMBOLSADO y se excluye de
                ventas)
              </option>
              <option value="CAMBIO">
                CAMBIO DE PRENDA (Solo registra ticket para control)
              </option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
              MOTIVO / DETALLE *
            </label>
            <textarea
              rows={3}
              required
              placeholder="Ej. Cliente devolvió la prenda por talla incorrecta..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full border border-outline-variant px-3 py-2 text-xs outline-none focus:border-black"
            />
          </div>

          {preferredSolution === 'REEMBOLSO' && (
            <label className="flex items-center gap-2 text-xs font-headline font-bold uppercase tracking-wide cursor-pointer select-none">
              <input
                type="checkbox"
                checked={restoreStock}
                onChange={(e) => setRestoreStock(e.target.checked)}
                className="rounded border-outline-variant text-black focus:ring-black"
              />
              REINGRESAR STOCK AL INVENTARIO (PRODUCTOS DEL CATÁLOGO)
            </label>
          )}

          <div className="flex justify-end gap-3 pt-4 border-t border-outline-variant/30">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-outline text-[10px] font-headline font-bold uppercase tracking-widest hover:bg-surface-container"
            >
              CANCELAR
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !isValidOrderId || isOrderError}
              className="px-5 py-2 bg-black text-white text-[10px] font-headline font-bold uppercase tracking-widest hover:bg-black/85 disabled:opacity-50"
            >
              {isSubmitting ? 'REGISTRANDO...' : 'CONFIRMAR DEVOLUCIÓN'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
