import type { DraftManualItem } from '../../model/useManualOrderForm';

interface ManualOrderItemsListProps {
  items: DraftManualItem[];
  isWholeOrderGift: boolean;
  deductStock: boolean;
  onRemoveItem: (key: string) => void;
}

export const ManualOrderItemsList = ({
  items,
  isWholeOrderGift,
  deductStock,
  onRemoveItem,
}: ManualOrderItemsListProps) => {
  if (items.length === 0) return null;

  const totalQtyBySku = new Map<string, number>();
  for (const item of items) {
    if (item.variantSku) {
      totalQtyBySku.set(
        item.variantSku,
        (totalQtyBySku.get(item.variantSku) ?? 0) + item.quantity,
      );
    }
  }

  return (
    <div className="border border-outline-variant overflow-hidden">
      <table className="w-full text-xs text-left">
        <thead className="bg-surface-container-lowest text-[10px] font-headline font-bold uppercase tracking-widest text-secondary border-b border-outline-variant/50">
          <tr>
            <th className="px-4 py-2.5">ARTÍCULO</th>
            <th className="px-4 py-2.5 text-center">CANT.</th>
            <th className="px-4 py-2.5 text-right">COSTO ASUMIDO</th>
            <th className="px-4 py-2.5 text-right">P. COBRADO</th>
            <th className="px-4 py-2.5 text-right">SUBTOTAL</th>
            <th className="px-4 py-2.5 text-right"></th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const isGift = isWholeOrderGift || item.isGift;
            const effectiveUnit = isGift ? 0 : item.unitPrice;
            const assumedCost = item.quantity * item.unitCost;
            const exceedsStock =
              deductStock &&
              item.mode === 'catalog' &&
              item.variantSku !== undefined &&
              item.availableStock !== undefined &&
              (totalQtyBySku.get(item.variantSku) ?? item.quantity) >
                item.availableStock;

            return (
              <tr
                key={item.key}
                className={`border-b border-outline-variant/30 ${exceedsStock ? 'bg-amber-50/50' : ''}`}
              >
                <td className="px-4 py-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-headline font-bold uppercase">
                      {item.productName}
                    </p>
                    {isGift && (
                      <span className="bg-amber-100 text-amber-800 px-1.5 py-0.5 text-[9px] font-bold tracking-widest uppercase">
                        REGALO
                      </span>
                    )}
                    {exceedsStock && (
                      <span className="bg-amber-100 border border-amber-300 text-amber-900 px-1.5 py-0.5 text-[9px] font-bold tracking-widest uppercase">
                        EXCEDE STOCK (DISP: {item.availableStock})
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-secondary uppercase">
                    {item.mode === 'catalog'
                      ? `${item.variantLabel} (${item.variantSku})`
                      : 'Concepto Libre'}
                  </p>
                </td>
                <td className="px-4 py-2.5 text-center font-bold">
                  {item.quantity}
                </td>
                <td className="px-4 py-2.5 text-right text-secondary">
                  S/ {assumedCost.toFixed(2)}
                </td>
                <td className="px-4 py-2.5 text-right">
                  S/ {effectiveUnit.toFixed(2)}
                </td>
                <td className="px-4 py-2.5 text-right font-bold">
                  S/ {(item.quantity * effectiveUnit).toFixed(2)}
                </td>
                <td className="px-4 py-2.5 text-right">
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.key)}
                    className="text-red-600 hover:text-red-800"
                    title="Quitar ítem"
                  >
                    <span className="material-symbols-outlined text-base">
                      delete
                    </span>
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
