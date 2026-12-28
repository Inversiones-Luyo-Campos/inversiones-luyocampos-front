import type { Order } from '../../../../entities/sales/order/model/types';

interface OrderItemsFinancialCardProps {
  order: Order;
  totalAmount: number;
  amountPaid: number;
  balanceDue: number;
}

export const OrderItemsFinancialCard = ({
  order,
  totalAmount,
  amountPaid,
  balanceDue,
}: OrderItemsFinancialCardProps) => {
  const totalGiftCostLoss = (order.items || []).reduce((sum, item) => {
    const isGift = Boolean(item.isGift) || Number(item.unitPrice) === 0;
    return sum + (isGift ? item.quantity * Number(item.unitCost || 0) : 0);
  }, 0);

  return (
    <div className="bg-white border border-outline-variant shadow-sm">
      <div className="p-6 border-b border-outline-variant/50">
        <h3 className="font-headline font-bold text-sm tracking-widest uppercase flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">
            shopping_bag
          </span>
          ARTÍCULOS DE LA ORDEN
        </h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-surface-container-lowest text-[10px] font-headline font-bold uppercase tracking-widest text-secondary border-b border-outline-variant/50">
            <tr>
              <th className="px-6 py-4">PRODUCTO / CONCEPTO</th>
              <th className="px-6 py-4 text-center">COSTO UNIT.</th>
              <th className="px-6 py-4 text-center">PRECIO COBRADO</th>
              <th className="px-6 py-4 text-center">CANT.</th>
              <th className="px-6 py-4 text-right">SUBTOTAL</th>
            </tr>
          </thead>
          <tbody>
            {order.items && order.items.length > 0 ? (
              order.items.map((item) => {
                const mainTitle =
                  item.productName ||
                  item.customItemName ||
                  item.variantSku ||
                  'Artículo';
                const isGift =
                  Boolean(item.isGift) || Number(item.unitPrice) === 0;
                const unitCost = Number(item.unitCost || 0);

                return (
                  <tr
                    key={item.id}
                    className="border-b border-outline-variant/30"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <p className="font-headline font-bold text-xs uppercase">
                          {mainTitle}
                        </p>
                        {isGift && (
                          <span className="bg-amber-100 text-amber-800 px-2 py-0.5 text-[9px] font-bold tracking-widest uppercase">
                            REGALO / CORTESÍA
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-secondary tracking-widest uppercase mt-1">
                        {item.variantSku
                          ? `SKU: ${item.variantSku}`
                          : item.productId
                            ? `ID PROD: #${item.productId}`
                            : 'REGISTRO MANUAL / HISTÓRICO'}
                      </p>
                    </td>
                    <td className="px-6 py-4 text-center font-headline text-xs text-secondary">
                      {unitCost > 0 ? `S/ ${unitCost.toFixed(2)}` : '-'}
                    </td>
                    <td className="px-6 py-4 text-center font-headline font-medium text-xs">
                      S/ {Number(item.unitPrice).toFixed(2)}
                    </td>
                    <td className="px-6 py-4 text-center font-headline font-bold text-xs">
                      {item.quantity}
                    </td>
                    <td className="px-6 py-4 text-right font-headline font-bold text-xs">
                      S/ {(Number(item.unitPrice) * item.quantity).toFixed(2)}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-8 text-center text-secondary text-xs uppercase tracking-widest"
                >
                  No hay detalles de artículos disponibles.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="p-6 bg-surface-container-lowest flex justify-end">
        <div className="w-80 space-y-3">
          <div className="flex justify-between items-center text-xs font-headline tracking-widest text-secondary">
            <span>TOTAL A COBRAR</span>
            <span className="font-bold text-black">
              S/ {totalAmount.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between items-center text-xs font-headline tracking-widest text-secondary">
            <span>MONTO PAGADO</span>
            <span className="font-bold text-green-700">
              S/ {amountPaid.toFixed(2)}
            </span>
          </div>
          {totalGiftCostLoss > 0 && (
            <div className="flex justify-between items-center text-xs font-headline tracking-widest text-amber-800">
              <span>PÉRDIDA / COSTO REGALO</span>
              <span className="font-bold">
                - S/ {totalGiftCostLoss.toFixed(2)}
              </span>
            </div>
          )}
          <div className="border-t border-outline-variant/50 pt-3 flex justify-between items-center text-sm font-headline font-bold">
            <span>SALDO PENDIENTE</span>
            <span
              className={`text-xl ${
                balanceDue > 0 ? 'text-red-600' : 'text-green-700'
              }`}
            >
              S/ {balanceDue.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
