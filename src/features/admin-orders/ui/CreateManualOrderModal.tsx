import { useManualOrderForm } from '../model/useManualOrderForm';
import { ManualOrderItemBuilder } from './components/ManualOrderItemBuilder';
import { ManualOrderItemsList } from './components/ManualOrderItemsList';
import { ManualOrderPaymentSummary } from './components/ManualOrderPaymentSummary';

interface CreateManualOrderModalProps {
  onClose: () => void;
  onSuccess?: (orderId: number) => void;
}

export const CreateManualOrderModal = ({
  onClose,
  onSuccess,
}: CreateManualOrderModalProps) => {
  const form = useManualOrderForm(onClose, onSuccess);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white max-w-3xl w-full shadow-2xl border-t-4 border-black my-8 max-h-[92vh] flex flex-col">
        <div className="p-6 border-b border-outline-variant/50 flex justify-between items-center bg-surface-container-lowest">
          <div>
            <h3 className="text-xl font-headline font-bold text-black uppercase tracking-tighter">
              REGISTRAR VENTA MANUAL O REGALO
            </h3>
            <p className="text-[11px] font-headline text-secondary uppercase tracking-widest mt-1">
              VENTA DIRECTA, ENTREGA CON SALDO PENDIENTE O CORTESÍA CON COSTO ASUMIDO
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-secondary hover:text-black p-1"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {form.errorMsg && (
            <div className="bg-red-50 border-l-4 border-red-600 text-red-700 px-4 py-3 text-xs font-bold uppercase tracking-wide">
              {form.errorMsg}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
                NOMBRE DEL CLIENTE / BENEFICIARIO
              </label>
              <input
                type="text"
                value={form.customerName}
                onChange={(e) => form.setCustomerName(e.target.value)}
                placeholder="Ej. Mauricio Valdicia (vacío = Cliente Mostrador)"
                className="w-full border border-outline-variant px-3 py-2.5 text-xs outline-none focus:border-black"
              />
            </div>
            <div>
              <label className="block text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-1">
                CELULAR / TELÉFONO (OPCIONAL)
              </label>
              <input
                type="text"
                value={form.customerPhone}
                onChange={(e) => form.setCustomerPhone(e.target.value)}
                placeholder="Ej. 959998951"
                className="w-full border border-outline-variant px-3 py-2.5 text-xs outline-none focus:border-black"
              />
            </div>
          </div>

          <ManualOrderItemBuilder
            itemMode={form.itemMode}
            onModeChange={form.setItemMode}
            productSearch={form.productSearch}
            onProductSearchChange={form.setProductSearch}
            isSearchingProducts={form.isSearchingProducts}
            catalogProducts={form.catalogProducts}
            selectedProductId={form.selectedProductId}
            selectedProduct={form.selectedProduct}
            onProductSelect={form.handleProductSelect}
            selectedSku={form.selectedSku}
            onVariantSelect={form.handleVariantSelect}
            customItemName={form.customItemName}
            onCustomItemNameChange={form.setCustomItemName}
            draftQty={form.draftQty}
            onDraftQtyChange={form.setDraftQty}
            draftPrice={form.draftPrice}
            onDraftPriceChange={form.setDraftPrice}
            draftBaseUnitPrice={form.draftBaseUnitPrice}
            draftStockWarning={form.draftStockWarning}
            draftCost={form.draftCost}
            onDraftCostChange={form.setDraftCost}
            draftIsGift={form.draftIsGift}
            isWholeOrderGift={form.isWholeOrderGift}
            onToggleDraftGift={form.handleToggleDraftGift}
            deductStock={form.deductStock}
            onDeductStockChange={form.setDeductStock}
            onAddItem={form.handleAddItem}
          />

          <ManualOrderItemsList
            items={form.items}
            isWholeOrderGift={form.isWholeOrderGift}
            deductStock={form.deductStock}
            onRemoveItem={form.handleRemoveItem}
          />

          <ManualOrderPaymentSummary
            paymentMethod={form.paymentMethod}
            onPaymentMethodChange={form.setPaymentMethod}
            shippingAddress={form.shippingAddress}
            onShippingAddressChange={form.setShippingAddress}
            notes={form.notes}
            onNotesChange={form.setNotes}
            isDeliveredToCustomer={form.isDeliveredToCustomer}
            onDeliveredChange={form.setIsDeliveredToCustomer}
            isPartialPayment={form.isPartialPayment}
            onPartialPaymentChange={form.setIsPartialPayment}
            amountPaidInput={form.amountPaidInput}
            onAmountPaidInputChange={form.setAmountPaidInput}
            isWholeOrderGift={form.isWholeOrderGift}
            totalAmount={form.totalAmount}
            totalGiftCostLoss={form.totalGiftCostLoss}
            effectiveAmountPaid={form.effectiveAmountPaid}
            balanceDue={form.balanceDue}
          />
        </div>

        <div className="p-5 border-t border-outline-variant/50 bg-surface-container-lowest flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 border border-outline text-[11px] font-headline font-bold uppercase tracking-widest hover:bg-surface-container transition-colors"
          >
            CANCELAR
          </button>
          <button
            type="button"
            onClick={form.handleSubmit}
            disabled={form.isCreating}
            className="px-6 py-2.5 bg-black text-white text-[11px] font-headline font-bold uppercase tracking-widest hover:bg-zinc-800 transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-sm">check</span>
            {form.isCreating ? 'REGISTRANDO...' : 'CONFIRMAR OPERACIÓN'}
          </button>
        </div>
      </div>
    </div>
  );
};
