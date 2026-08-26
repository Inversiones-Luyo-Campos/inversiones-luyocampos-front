import { useState } from 'react';
import { useAdjustStockMutation } from '../../../entities/catalog/inventory/api/inventoryApi';
import { productApi } from '../../../entities/catalog/product/api/productApi';
import { useDispatch } from 'react-redux';
import type { Product } from '../../../entities/catalog/product/model/types';

interface StockAdjustmentModalProps {
  product: Product;
  onClose: () => void;
}

export const StockAdjustmentModal = ({ product, onClose }: StockAdjustmentModalProps) => {
  const [selectedSku, setSelectedSku] = useState<string>('');
  const [quantity, setQuantity] = useState<string>('');
  const [reason, setReason] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const dispatch = useDispatch();

  const [adjustStock, { isLoading }] = useAdjustStockMutation();

  const handleAdjust = async () => {
    if (!selectedSku) {
      setErrorMsg('Selecciona una variante primero.');
      return;
    }
    const qty = parseInt(quantity, 10);
    if (isNaN(qty) || qty === 0) {
      setErrorMsg('Ingresa una cantidad válida diferente de 0.');
      return;
    }
    if (!reason.trim()) {
      setErrorMsg('Ingresa un motivo para el ajuste.');
      return;
    }

    try {
      setErrorMsg(null);
      await adjustStock({
        productId: product.id,
        sku: selectedSku,
        payload: {
          quantity: qty,
          reason,
        }
      }).unwrap();
      
      dispatch(productApi.util.invalidateTags(['Product']));
      onClose(); // Cerrar modal si fue exitoso
    } catch (error: unknown) {
      const errorData = (error as { data?: { message?: string, error?: { message?: string } } })?.data;
      const message = errorData?.error?.message || errorData?.message || 'Error al ajustar el inventario.';
      setErrorMsg(message);
    }
  };

  const selectedVariant = product.variants.find(v => v.sku === selectedSku);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white p-8 max-w-md w-full shadow-2xl border-t-4 border-primary">
        <h3 className="text-xl font-headline font-bold text-[#160000] mb-2 uppercase tracking-tighter">AJUSTAR INVENTARIO</h3>
        <p className="text-xs text-secondary mb-6 leading-relaxed font-mono truncate" title={product.name}>
          {product.code} - {product.name}
        </p>

        {errorMsg && (
          <div className="bg-error/10 border-l-4 border-error text-error px-4 py-2 mb-6 text-[11px] font-bold uppercase tracking-wide">
            {errorMsg}
          </div>
        )}

        <div className="space-y-5">
          {/* Select Variante */}
          <div>
            <label className="block text-[11px] font-headline font-bold text-[#160000] uppercase tracking-widest mb-2">
              Seleccionar Variante
            </label>
            <select
              value={selectedSku}
              onChange={(e) => setSelectedSku(e.target.value)}
              className="w-full bg-surface-container-lowest border border-outline-variant p-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors appearance-none"
            >
              <option value="" disabled>-- Elige Color/Talla --</option>
              {product.variants.map((v) => (
                <option key={v.sku} value={v.sku}>
                  {v.color} / {v.size} (Stock: {v.stock})
                </option>
              ))}
            </select>
          </div>

          {/* Cantidad y Stock Actual */}
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-[11px] font-headline font-bold text-[#160000] uppercase tracking-widest mb-2">
                Cantidad a Ajustar
              </label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="+10 o -5"
                className="w-full bg-surface-container-lowest border border-outline-variant p-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              />
              <p className="text-[10px] text-secondary mt-1">Usa - para mermas/salidas.</p>
            </div>
            
            <div className="w-1/3">
              <label className="block text-[11px] font-headline font-bold text-secondary uppercase tracking-widest mb-2">
                Stock Final
              </label>
              <div className="w-full bg-surface-dim border border-outline-variant p-3 text-sm font-bold text-center text-[#160000]">
                {selectedVariant && quantity ? (
                  (selectedVariant.stock + (parseInt(quantity, 10) || 0))
                ) : '-'}
              </div>
            </div>
          </div>

          {/* Motivo */}
          <div>
            <label className="block text-[11px] font-headline font-bold text-[#160000] uppercase tracking-widest mb-2">
              Motivo del Ajuste
            </label>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Ej. Conteo físico, Devolución, Merma..."
              className="w-full bg-surface-container-lowest border border-outline-variant p-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
            />
          </div>
        </div>

        <div className="flex gap-4 justify-end mt-8">
          <button 
            type="button" 
            onClick={onClose}
            className="px-6 py-3 border border-outline text-[11px] font-headline font-bold uppercase tracking-widest hover:bg-surface-container transition-colors"
          >
            CANCELAR
          </button>
          <button 
            type="button" 
            onClick={handleAdjust}
            disabled={isLoading}
            className="px-6 py-3 bg-black text-white text-[11px] font-headline font-bold uppercase tracking-widest hover:bg-black/80 transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {isLoading ? (
              <span className="material-symbols-outlined text-sm animate-spin">refresh</span>
            ) : (
              <span className="material-symbols-outlined text-sm">save</span>
            )}
            {isLoading ? 'GUARDANDO...' : 'GUARDAR AJUSTE'}
          </button>
        </div>
      </div>
    </div>
  );
};
