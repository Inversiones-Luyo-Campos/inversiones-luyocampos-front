import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useRegisterManualPaymentMutation } from '../../../../entities/sales/order/api/orderApi';
import { dashboardApi } from '../../../../entities/analytics/dashboard/api/dashboardApi';
import { customerApi } from '../../../../entities/sales/customer/api/customerApi';

interface RegisterPaymentModalProps {
  orderId: number;
  balanceDue: number;
  defaultPaymentMethod?: string | null;
  currentStatus: string;
  onClose: () => void;
  onToast: (text: string, type: 'success' | 'error') => void;
}

export const RegisterPaymentModal = ({
  orderId,
  balanceDue,
  defaultPaymentMethod,
  currentStatus,
  onClose,
  onToast,
}: RegisterPaymentModalProps) => {
  const dispatch = useDispatch();
  const [registerPayment, { isLoading }] = useRegisterManualPaymentMutation();

  const [amountInput, setAmountInput] = useState(balanceDue.toFixed(2));
  const [methodInput, setMethodInput] = useState(
    defaultPaymentMethod && defaultPaymentMethod !== 'CREDITO_MANUAL'
      ? defaultPaymentMethod
      : 'EFECTIVO',
  );
  const [notesInput, setNotesInput] = useState('');
  const [markAsDelivered, setMarkAsDelivered] = useState(true);

  const handleConfirm = async () => {
    const amount = parseFloat(amountInput);
    if (isNaN(amount) || amount <= 0 || amount > balanceDue) {
      onToast(
        `Ingresa un monto válido entre S/ 0.01 y S/ ${balanceDue.toFixed(2)}`,
        'error',
      );
      return;
    }

    try {
      await registerPayment({
        id: orderId,
        payload: {
          amount,
          paymentMethod: methodInput,
          notes: notesInput.trim() || undefined,
          markAsDeliveredWhenPaid: markAsDelivered,
        },
      }).unwrap();

      dispatch(dashboardApi.util.invalidateTags(['Dashboard']));
      dispatch(customerApi.util.invalidateTags(['Customer']));
      onToast('Abono registrado correctamente', 'success');
      onClose();
    } catch (error: unknown) {
      const errorData = (
        error as { data?: { message?: string; error?: { message?: string } } }
      )?.data;
      onToast(
        errorData?.error?.message ||
          errorData?.message ||
          'Error al registrar el abono',
        'error',
      );
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white p-8 shadow-2xl max-w-md w-full border-t-4 border-green-700">
        <h3 className="font-headline font-bold text-lg tracking-tighter uppercase text-black mb-1">
          REGISTRAR ABONO / PAGO DE SALDO
        </h3>
        <p className="text-xs text-secondary uppercase tracking-widest mb-6">
          SALDO PENDIENTE ACTUAL:{' '}
          <strong className="text-red-600">S/ {balanceDue.toFixed(2)}</strong>
        </p>

        <div className="space-y-4">
          <div>
            <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
              MONTO A ABONAR (S/)
            </label>
            <input
              type="number"
              min={0.01}
              max={balanceDue}
              step="0.01"
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              className="w-full border border-outline-variant px-3 py-2.5 text-sm font-bold outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
              MÉTODO DE PAGO
            </label>
            <select
              value={methodInput}
              onChange={(e) => setMethodInput(e.target.value)}
              className="w-full border border-outline-variant bg-white px-3 py-2.5 text-xs outline-none focus:border-black"
            >
              <option value="EFECTIVO">Efectivo</option>
              <option value="YAPE">Yape</option>
              <option value="PLIN">Plin</option>
              <option value="TRANSFERENCIA">Transferencia Bancaria</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
              NOTA DEL ABONO (OPCIONAL)
            </label>
            <input
              type="text"
              value={notesInput}
              onChange={(e) => setNotesInput(e.target.value)}
              placeholder="Ej. Pagó por Yape / Canceló deuda total"
              className="w-full border border-outline-variant px-3 py-2.5 text-xs outline-none focus:border-black"
            />
          </div>

          {currentStatus === 'PENDING' && (
            <label className="flex items-center gap-2 text-xs text-secondary cursor-pointer select-none pt-1">
              <input
                type="checkbox"
                checked={markAsDelivered}
                onChange={(e) => setMarkAsDelivered(e.target.checked)}
                className="rounded border-outline-variant text-black focus:ring-black"
              />
              Marcar pedido como ENTREGADO al liquidar el 100% del saldo
            </label>
          )}
        </div>

        <div className="flex justify-end gap-3 mt-8">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 border border-outline text-xs font-bold tracking-widest uppercase hover:bg-surface-container transition-colors"
          >
            CANCELAR
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={isLoading}
            className="px-6 py-2.5 bg-green-700 text-white text-xs font-bold tracking-widest uppercase hover:bg-green-800 transition-colors disabled:opacity-50"
          >
            {isLoading ? 'GUARDANDO...' : 'CONFIRMAR ABONO'}
          </button>
        </div>
      </div>
    </div>
  );
};
