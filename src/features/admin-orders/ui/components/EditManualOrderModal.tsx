import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useUpdateManualOrderMutation } from '../../../../entities/sales/order/api/orderApi';
import { dashboardApi } from '../../../../entities/analytics/dashboard/api/dashboardApi';
import { customerApi } from '../../../../entities/sales/customer/api/customerApi';
import { reportsApi } from '../../../../entities/analytics/reports/api/reportsApi';
import type {
  Order,
  OrderStatus,
} from '../../../../entities/sales/order/model/types';

interface EditManualOrderModalProps {
  order: Order;
  totalAmount: number;
  amountPaid: number;
  onClose: () => void;
  onToast: (text: string, type: 'success' | 'error') => void;
}

export const EditManualOrderModal = ({
  order,
  totalAmount: initialTotal,
  amountPaid: initialPaid,
  onClose,
  onToast,
}: EditManualOrderModalProps) => {
  const dispatch = useDispatch();
  const [updateManualOrder, { isLoading }] = useUpdateManualOrderMutation();

  const [customerName, setCustomerName] = useState(order.customerName || '');
  const [customerPhone, setCustomerPhone] = useState(order.customerPhone || '');
  const [totalAmount, setTotalAmount] = useState(initialTotal.toFixed(2));
  const [amountPaid, setAmountPaid] = useState(initialPaid.toFixed(2));
  const [paymentMethod, setPaymentMethod] = useState(
    order.paymentMethod || 'EFECTIVO',
  );
  const [status, setStatus] = useState<OrderStatus>(order.status);
  const [shippingAddress, setShippingAddress] = useState(
    order.shippingAddress || '',
  );
  const [notes, setNotes] = useState(order.notes || '');

  const parsedTotal = Math.max(0, Number(totalAmount) || 0);
  const parsedPaid = Math.min(parsedTotal, Math.max(0, Number(amountPaid) || 0));
  const calculatedBalance = Math.max(0, parsedTotal - parsedPaid);

  const handleMarkFullyPaid = () => {
    setAmountPaid(parsedTotal.toFixed(2));
    if (status === 'PENDING') {
      setStatus('PAID');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateManualOrder({
        id: order.id,
        payload: {
          customerName: customerName.trim() || null,
          customerPhone: customerPhone.trim() || null,
          totalAmount: parsedTotal,
          amountPaid: parsedPaid,
          paymentMethod: paymentMethod || null,
          shippingAddress: shippingAddress.trim() || null,
          notes: notes.trim() || null,
          status,
        },
      }).unwrap();

      dispatch(dashboardApi.util.invalidateTags(['Dashboard']));
      dispatch(customerApi.util.invalidateTags(['Customer']));
      dispatch(reportsApi.util.invalidateTags(['Reports']));
      onToast('Venta manual actualizada correctamente', 'success');
      onClose();
    } catch (error: unknown) {
      const errData = (error as { data?: { message?: string } })?.data;
      onToast(errData?.message || 'Error al actualizar la venta', 'error');
    }
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white border-t-4 border-black p-6 max-w-lg w-full shadow-2xl my-8">
        <div className="flex justify-between items-center mb-4 pb-3 border-b border-outline-variant/40">
          <div>
            <h3 className="text-lg font-headline font-bold uppercase tracking-tight">
              EDITAR VENTA #{order.id.toString().padStart(5, '0')}
            </h3>
            <p className="text-[10px] font-headline text-secondary uppercase tracking-widest">
              REGISTRO MANUAL / HISTÓRICO EXCEL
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

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
                NOMBRE DEL CLIENTE
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full border border-outline-variant px-3 py-2 text-xs outline-none focus:border-black"
              />
            </div>
            <div>
              <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
                TELÉFONO / CELULAR
              </label>
              <input
                type="text"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="w-full border border-outline-variant px-3 py-2 text-xs outline-none focus:border-black"
              />
            </div>
          </div>

          <div className="p-3 bg-surface-container-lowest border border-outline-variant/50 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary">
                MONTOS Y SALDO
              </span>
              {calculatedBalance > 0 && (
                <button
                  type="button"
                  onClick={handleMarkFullyPaid}
                  className="text-[10px] font-headline font-bold uppercase tracking-widest bg-green-700 text-white px-2.5 py-1 hover:bg-green-800 transition-colors"
                >
                  CANCELAR DEUDA (SALDO S/ 0.00)
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
                  TOTAL (S/)
                </label>
                <input
                  type="number"
                  min={0}
                  step="0.01"
                  value={totalAmount}
                  onChange={(e) => setTotalAmount(e.target.value)}
                  className="w-full border border-outline-variant bg-white px-3 py-2 text-xs font-bold outline-none focus:border-black"
                />
              </div>
              <div>
                <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
                  PAGADO (S/)
                </label>
                <input
                  type="number"
                  min={0}
                  max={parsedTotal}
                  step="0.01"
                  value={amountPaid}
                  onChange={(e) => setAmountPaid(e.target.value)}
                  className="w-full border border-outline-variant bg-white px-3 py-2 text-xs font-bold text-green-700 outline-none focus:border-black"
                />
              </div>
              <div>
                <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
                  SALDO (S/)
                </label>
                <div
                  className={`w-full border border-outline-variant/50 px-3 py-2 text-xs font-bold ${
                    calculatedBalance > 0
                      ? 'bg-red-50 text-red-700'
                      : 'bg-green-50 text-green-700'
                  }`}
                >
                  S/ {calculatedBalance.toFixed(2)}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
                MÉTODO DE PAGO
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full border border-outline-variant px-3 py-2 text-xs bg-white outline-none focus:border-black"
              >
                <option value="EFECTIVO">EFECTIVO</option>
                <option value="YAPE">YAPE</option>
                <option value="PLIN">PLIN</option>
                <option value="TRANSFERENCIA">TRANSFERENCIA</option>
                <option value="TARJETA">TARJETA</option>
                <option value="CORTESIA_REGALO">CORTESÍA / REGALO</option>
                <option value="OTRO">OTRO</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
                ESTADO
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as OrderStatus)}
                className="w-full border border-outline-variant px-3 py-2 text-xs bg-white outline-none focus:border-black"
              >
                <option value="PENDING">PENDIENTE</option>
                <option value="PAID">PAGADO</option>
                <option value="SHIPPED">ENVIADO</option>
                <option value="DELIVERED">ENTREGADO</option>
                <option value="CANCELLED">CANCELADO</option>
                <option value="REFUNDED">REEMBOLSADO</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
              DIRECCIÓN / REFERENCIA
            </label>
            <input
              type="text"
              value={shippingAddress}
              onChange={(e) => setShippingAddress(e.target.value)}
              className="w-full border border-outline-variant px-3 py-2 text-xs outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
              NOTAS / OBSERVACIONES
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full border border-outline-variant px-3 py-2 text-xs outline-none focus:border-black"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-outline-variant/30">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-outline text-[10px] font-headline font-bold uppercase tracking-widest hover:bg-surface-container"
            >
              CANCELAR
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-5 py-2 bg-black text-white text-[10px] font-headline font-bold uppercase tracking-widest hover:bg-black/90 disabled:opacity-50"
            >
              {isLoading ? 'GUARDANDO...' : 'GUARDAR CAMBIOS'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
