import { PAYMENT_METHODS } from '../../model/useManualOrderForm';

interface ManualOrderPaymentSummaryProps {
  paymentMethod: string;
  onPaymentMethodChange: (method: string) => void;
  shippingAddress: string;
  onShippingAddressChange: (val: string) => void;
  notes: string;
  onNotesChange: (val: string) => void;
  isDeliveredToCustomer: boolean;
  onDeliveredChange: (checked: boolean) => void;
  isPartialPayment: boolean;
  onPartialPaymentChange: (checked: boolean) => void;
  amountPaidInput: string;
  onAmountPaidInputChange: (val: string) => void;
  isWholeOrderGift: boolean;
  totalAmount: number;
  totalGiftCostLoss: number;
  effectiveAmountPaid: number;
  balanceDue: number;
}

export const ManualOrderPaymentSummary = ({
  paymentMethod,
  onPaymentMethodChange,
  shippingAddress,
  onShippingAddressChange,
  notes,
  onNotesChange,
  isDeliveredToCustomer,
  onDeliveredChange,
  isPartialPayment,
  onPartialPaymentChange,
  amountPaidInput,
  onAmountPaidInputChange,
  isWholeOrderGift,
  totalAmount,
  totalGiftCostLoss,
  effectiveAmountPaid,
  balanceDue,
}: ManualOrderPaymentSummaryProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
      <div className="space-y-3">
        <div>
          <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
            MODALIDAD / MÉTODO DE PAGO
          </label>
          <select
            value={paymentMethod}
            onChange={(e) => {
              const val = e.target.value;
              onPaymentMethodChange(val);
              if (val === 'CREDITO_MANUAL') {
                onPartialPaymentChange(true);
                if (!amountPaidInput) onAmountPaidInputChange('0');
              }
            }}
            className="w-full border border-outline-variant bg-white px-3 py-2 text-xs outline-none focus:border-black"
          >
            {PAYMENT_METHODS.map((pm) => (
              <option key={pm.value} value={pm.value}>
                {pm.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
            DIRECCIÓN / PUNTO DE ENTREGA (OPCIONAL)
          </label>
          <input
            type="text"
            value={shippingAddress}
            onChange={(e) => onShippingAddressChange(e.target.value)}
            placeholder="Ej. Entregado en tienda / Domicilio..."
            className="w-full border border-outline-variant px-3 py-2 text-xs outline-none focus:border-black"
          />
        </div>

        <div>
          <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
            OBSERVACIONES / NOTAS (OPCIONAL)
          </label>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => onNotesChange(e.target.value)}
            placeholder="Ej. Se llevó la prenda hoy, paga quincena..."
            className="w-full border border-outline-variant px-3 py-2 text-xs outline-none focus:border-black"
          />
        </div>
      </div>

      <div className="bg-surface-container-lowest border border-outline-variant p-4 flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          <div className="flex justify-between items-center text-xs font-headline uppercase">
            <span className="text-secondary font-bold tracking-widest">
              TOTAL A COBRAR:
            </span>
            <span className="text-lg font-bold text-black">
              S/ {totalAmount.toFixed(2)}
            </span>
          </div>

          <label className="flex items-center gap-2 text-xs font-medium text-black cursor-pointer select-none">
            <input
              type="checkbox"
              checked={isDeliveredToCustomer}
              onChange={(e) => onDeliveredChange(e.target.checked)}
              className="rounded border-outline-variant text-black focus:ring-black"
            />
            Ya se entregó el pedido al cliente (Entregado)
          </label>

          {!isWholeOrderGift && (
            <>
              <label className="flex items-center gap-2 text-xs font-medium text-black cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={isPartialPayment}
                  onChange={(e) => {
                    onPartialPaymentChange(e.target.checked);
                    if (e.target.checked && !amountPaidInput) {
                      onAmountPaidInputChange('0');
                    }
                  }}
                  className="rounded border-outline-variant text-black focus:ring-black"
                />
                Aún no termina de pagar (Dejó saldo pendiente)
              </label>

              {isPartialPayment && (
                <div>
                  <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
                    MONTO ABONADO HOY (S/)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={totalAmount}
                    step="0.01"
                    value={amountPaidInput}
                    onChange={(e) => onAmountPaidInputChange(e.target.value)}
                    className="w-full border border-outline-variant bg-white px-3 py-2 text-xs font-bold outline-none focus:border-black"
                  />
                </div>
              )}
            </>
          )}
        </div>

        <div className="border-t border-outline-variant/60 pt-3 space-y-1.5">
          <div className="flex justify-between text-xs font-headline">
            <span className="text-secondary uppercase tracking-widest text-[10px] font-bold">
              COBRADO:
            </span>
            <span className="font-bold text-green-700">
              S/ {effectiveAmountPaid.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between text-xs font-headline">
            <span className="text-secondary uppercase tracking-widest text-[10px] font-bold">
              SALDO QUE DEBE:
            </span>
            <span
              className={`font-bold ${
                balanceDue > 0 ? 'text-red-600' : 'text-secondary'
              }`}
            >
              S/ {balanceDue.toFixed(2)}
            </span>
          </div>

          {totalGiftCostLoss > 0 && (
            <div className="flex justify-between text-xs font-headline pt-1">
              <span className="text-amber-800 uppercase tracking-widest text-[10px] font-bold">
                PÉRDIDA / COSTO REGALO:
              </span>
              <span className="font-bold text-amber-800">
                - S/ {totalGiftCostLoss.toFixed(2)}
              </span>
            </div>
          )}

          <p className="text-[10px] text-secondary uppercase tracking-wider pt-1">
            ESTADO:{' '}
            <strong>
              {isDeliveredToCustomer ? 'ENTREGADO' : 'POR ENTREGAR'}
              {balanceDue > 0 ? ' (CON SALDO PENDIENTE)' : ' (SALDO S/ 0.00)'}
            </strong>
          </p>
        </div>
      </div>
    </div>
  );
};
