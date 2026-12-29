import type { Product } from '../../../../entities/catalog/product/model/types';

interface ManualOrderItemBuilderProps {
  itemMode: 'catalog' | 'custom';
  onModeChange: (mode: 'catalog' | 'custom') => void;
  productSearch: string;
  onProductSearchChange: (val: string) => void;
  isSearchingProducts: boolean;
  catalogProducts: Product[];
  selectedProductId: number | '';
  selectedProduct?: Product;
  onProductSelect: (idStr: string) => void;
  selectedSku: string;
  onVariantSelect: (sku: string) => void;
  customItemName: string;
  onCustomItemNameChange: (val: string) => void;
  draftQty: string;
  onDraftQtyChange: (val: string) => void;
  draftPrice: string;
  onDraftPriceChange: (val: string) => void;
  draftBaseUnitPrice: number | null;
  draftStockWarning: string | null;
  draftCost: string;
  onDraftCostChange: (val: string) => void;
  draftIsGift: boolean;
  isWholeOrderGift: boolean;
  onToggleDraftGift: (checked: boolean) => void;
  deductStock: boolean;
  onDeductStockChange: (checked: boolean) => void;
  onAddItem: () => void;
}

export const ManualOrderItemBuilder = ({
  itemMode,
  onModeChange,
  productSearch,
  onProductSearchChange,
  isSearchingProducts,
  catalogProducts,
  selectedProductId,
  selectedProduct,
  onProductSelect,
  selectedSku,
  onVariantSelect,
  customItemName,
  onCustomItemNameChange,
  draftQty,
  onDraftQtyChange,
  draftPrice,
  onDraftPriceChange,
  draftBaseUnitPrice,
  draftStockWarning,
  draftCost,
  onDraftCostChange,
  draftIsGift,
  isWholeOrderGift,
  onToggleDraftGift,
  deductStock,
  onDeductStockChange,
  onAddItem,
}: ManualOrderItemBuilderProps) => {
  const isGiftActive = draftIsGift || isWholeOrderGift;

  return (
    <div className="border border-outline-variant p-4 bg-surface-container-lowest/60 space-y-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-outline-variant/40 pb-3">
        <span className="text-[11px] font-headline font-bold uppercase tracking-widest text-black">
          AGREGAR ARTÍCULOS A LA ORDEN
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onModeChange('catalog')}
            className={`px-3 py-1 text-[10px] font-headline font-bold uppercase tracking-widest border transition-colors ${
              itemMode === 'catalog'
                ? 'bg-black text-white border-black'
                : 'bg-white text-secondary border-outline-variant'
            }`}
          >
            DEL CATÁLOGO
          </button>
          <button
            type="button"
            onClick={() => onModeChange('custom')}
            className={`px-3 py-1 text-[10px] font-headline font-bold uppercase tracking-widest border transition-colors ${
              itemMode === 'custom'
                ? 'bg-black text-white border-black'
                : 'bg-white text-secondary border-outline-variant'
            }`}
          >
            CONCEPTO LIBRE
          </button>
        </div>
      </div>

      {itemMode === 'catalog' ? (
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
                1. BUSCAR PRODUCTO {isSearchingProducts && '(BUSCANDO...)'}
              </label>
              <input
                type="text"
                value={productSearch}
                onChange={(e) => onProductSearchChange(e.target.value)}
                placeholder="Escribe modelo o nombre (ej. Jota, Venom, Pijama...)"
                className="w-full border border-outline-variant bg-white px-3 py-2 text-xs outline-none focus:border-black"
              />
            </div>
            <div>
              <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
                2. SELECCIONAR PRODUCTO
              </label>
              <select
                value={selectedProductId}
                onChange={(e) => onProductSelect(e.target.value)}
                className="w-full border border-outline-variant bg-white px-3 py-2 text-xs outline-none focus:border-black"
              >
                <option value="">-- Selecciona un producto --</option>
                {catalogProducts.map((p) => (
                  <option key={p.id} value={p.id}>
                    [{p.code}] {p.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
            <div className="sm:col-span-2">
              <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
                3. VARIANTE (COLOR / TALLA / STOCK / COSTO)
              </label>
              <select
                value={selectedSku}
                onChange={(e) => onVariantSelect(e.target.value)}
                disabled={!selectedProduct}
                className="w-full border border-outline-variant bg-white px-3 py-2 text-xs outline-none focus:border-black disabled:opacity-50"
              >
                <option value="">-- Selecciona variante --</option>
                {selectedProduct?.variants.map((v) => (
                  <option key={v.sku} value={v.sku}>
                    {v.color} {v.size ? `/ ${v.size}` : ''} — Stock: {v.stock} —
                    PV: S/ {Number(v.sellingPrice).toFixed(2)} (PC: S/{' '}
                    {Number(v.purchasePrice).toFixed(2)})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
                CANTIDAD
              </label>
              <input
                type="number"
                min={1}
                value={draftQty}
                onChange={(e) => onDraftQtyChange(e.target.value)}
                className="w-full border border-outline-variant bg-white px-3 py-2 text-xs outline-none focus:border-black"
              />
            </div>
            <div>
              <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
                P. VENTA TOTAL (S/)
              </label>
              <input
                type="number"
                min={0}
                step="0.01"
                disabled={isGiftActive}
                value={isGiftActive ? '0' : draftPrice}
                onChange={(e) => onDraftPriceChange(e.target.value)}
                placeholder="0.00"
                className="w-full border border-outline-variant bg-white px-3 py-2 text-xs outline-none focus:border-black disabled:bg-zinc-100"
              />
            </div>
          </div>

          {!isGiftActive &&
            draftBaseUnitPrice !== null &&
            parseInt(draftQty, 10) > 1 && (
              <p className="text-[11px] text-secondary font-medium text-right">
                Propuesto: S/ {draftBaseUnitPrice.toFixed(2)} c/u ×{' '}
                {parseInt(draftQty, 10)} = S/{' '}
                {(draftBaseUnitPrice * parseInt(draftQty, 10)).toFixed(2)}{' '}
                (editable)
              </p>
            )}

          {draftStockWarning && (
            <div className="bg-amber-50 border-l-4 border-amber-500 text-amber-900 px-3 py-2.5 text-xs flex items-start gap-2">
              <span className="material-symbols-outlined text-amber-600 text-base shrink-0">
                warning
              </span>
              <span className="font-medium">{draftStockWarning}</span>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 items-end">
          <div className="sm:col-span-2">
            <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
              DESCRIPCIÓN DEL ARTÍCULO
            </label>
            <input
              type="text"
              value={customItemName}
              onChange={(e) => onCustomItemNameChange(e.target.value)}
              placeholder="Ej. Pack especial / Obsequio"
              className="w-full border border-outline-variant bg-white px-3 py-2 text-xs outline-none focus:border-black"
            />
          </div>
          <div>
            <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
              CANTIDAD
            </label>
            <input
              type="number"
              min={1}
              value={draftQty}
              onChange={(e) => onDraftQtyChange(e.target.value)}
              className="w-full border border-outline-variant bg-white px-3 py-2 text-xs outline-none focus:border-black"
            />
          </div>
          <div>
            <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
              COSTO UNIT. (S/)
            </label>
            <input
              type="number"
              min={0}
              step="0.01"
              value={draftCost}
              onChange={(e) => onDraftCostChange(e.target.value)}
              placeholder="0.00"
              className="w-full border border-outline-variant bg-white px-3 py-2 text-xs outline-none focus:border-black"
            />
          </div>
          <div>
            <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
              P. VENTA TOTAL (S/)
            </label>
            <input
              type="number"
              min={0}
              step="0.01"
              disabled={isGiftActive}
              value={isGiftActive ? '0' : draftPrice}
              onChange={(e) => onDraftPriceChange(e.target.value)}
              placeholder="0.00"
              className="w-full border border-outline-variant bg-white px-3 py-2 text-xs outline-none focus:border-black disabled:bg-zinc-100"
            />
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pt-2">
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 text-xs text-secondary cursor-pointer select-none">
            <input
              type="checkbox"
              checked={deductStock}
              onChange={(e) => onDeductStockChange(e.target.checked)}
              className="rounded border-outline-variant text-black focus:ring-black"
            />
            Descontar stock físico del inventario
          </label>

          {!isWholeOrderGift && (
            <label className="flex items-center gap-2 text-xs font-medium text-amber-800 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={draftIsGift}
                onChange={(e) => onToggleDraftGift(e.target.checked)}
                className="rounded border-outline-variant text-amber-700 focus:ring-amber-700"
              />
              Este ítem es un Regalo / Cortesía (S/ 0.00)
            </label>
          )}
        </div>

        <button
          type="button"
          onClick={onAddItem}
          className="px-4 py-2 bg-zinc-900 text-white text-[10px] font-headline font-bold uppercase tracking-widest hover:bg-black transition-colors flex items-center gap-1"
        >
          <span className="material-symbols-outlined text-sm">add</span>
          AGREGAR A LA LISTA
        </button>
      </div>
    </div>
  );
};
