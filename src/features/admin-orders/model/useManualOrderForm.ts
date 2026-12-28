import { useState, useMemo } from 'react';
import { useDispatch } from 'react-redux';
import { useCreateManualOrderMutation } from '../../../entities/sales/order/api/orderApi';
import {
  productApi,
  useGetProductsPaginatedQuery,
} from '../../../entities/catalog/product/api/productApi';
import { dashboardApi } from '../../../entities/analytics/dashboard/api/dashboardApi';
import { customerApi } from '../../../entities/sales/customer/api/customerApi';
import type {
  Product,
  Variant,
} from '../../../entities/catalog/product/model/types';
import type { OrderStatus } from '../../../entities/sales/order/model/types';

export interface DraftManualItem {
  key: string;
  mode: 'catalog' | 'custom';
  productId?: number;
  productName: string;
  variantSku?: string;
  variantLabel?: string;
  availableStock?: number;
  quantity: number;
  unitPrice: number;
  unitCost: number;
  isGift: boolean;
}

export const PAYMENT_METHODS = [
  { value: 'EFECTIVO', label: 'Efectivo' },
  { value: 'YAPE', label: 'Yape' },
  { value: 'PLIN', label: 'Plin' },
  { value: 'TRANSFERENCIA', label: 'Transferencia Bancaria' },
  { value: 'CREDITO_MANUAL', label: 'Crédito / Cuenta por Cobrar' },
  { value: 'CORTESIA_REGALO', label: 'Regalo / Cortesía (Costo asumido)' },
];

export function useManualOrderForm(
  onClose: () => void,
  onSuccess?: (orderId: number) => void,
) {
  const dispatch = useDispatch();
  const [createManualOrder, { isLoading: isCreating }] =
    useCreateManualOrderMutation();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('EFECTIVO');
  const [shippingAddress, setShippingAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [deductStock, setDeductStock] = useState(true);
  const [isDeliveredToCustomer, setIsDeliveredToCustomer] = useState(true);
  const [isPartialPayment, setIsPartialPayment] = useState(false);
  const [amountPaidInput, setAmountPaidInput] = useState('');

  const [itemMode, setItemMode] = useState<'catalog' | 'custom'>('catalog');
  const [productSearch, setProductSearch] = useState('');
  const [selectedProductId, setSelectedProductId] = useState<number | ''>('');
  const [selectedSku, setSelectedSku] = useState('');
  const [customItemName, setCustomItemName] = useState('');
  const [draftQty, setDraftQty] = useState('1');
  const [draftPrice, setDraftPrice] = useState('');
  const [draftCost, setDraftCost] = useState('');
  const [draftIsGift, setDraftIsGift] = useState(false);

  const [items, setItems] = useState<DraftManualItem[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const isWholeOrderGift = paymentMethod === 'CORTESIA_REGALO';

  const { data: productsData, isFetching: isSearchingProducts } =
    useGetProductsPaginatedQuery({
      name: productSearch.trim() || undefined,
      page: 1,
      limit: 40,
    });

  const catalogProducts = useMemo(
    () => productsData?.products ?? [],
    [productsData],
  );

  const selectedProduct: Product | undefined = useMemo(
    () => catalogProducts.find((p) => p.id === Number(selectedProductId)),
    [catalogProducts, selectedProductId],
  );

  const selectedVariant: Variant | undefined = useMemo(
    () => selectedProduct?.variants.find((v) => v.sku === selectedSku),
    [selectedProduct, selectedSku],
  );

  const totalAmount = useMemo(() => {
    if (isWholeOrderGift) return 0;
    return (
      Math.round(
        items.reduce(
          (sum, item) =>
            sum + (item.isGift ? 0 : item.quantity * item.unitPrice),
          0,
        ) * 100,
      ) / 100
    );
  }, [items, isWholeOrderGift]);

  const totalGiftCostLoss = useMemo(
    () =>
      Math.round(
        items.reduce(
          (sum, item) =>
            sum +
            (isWholeOrderGift || item.isGift
              ? item.quantity * item.unitCost
              : 0),
          0,
        ) * 100,
      ) / 100,
    [items, isWholeOrderGift],
  );

  const effectiveAmountPaid = useMemo(() => {
    if (isWholeOrderGift) return 0;
    if (!isPartialPayment) return totalAmount;
    const parsed = parseFloat(amountPaidInput);
    if (isNaN(parsed) || parsed < 0) return 0;
    return Math.min(totalAmount, Math.round(parsed * 100) / 100);
  }, [isWholeOrderGift, isPartialPayment, amountPaidInput, totalAmount]);

  const balanceDue = useMemo(
    () =>
      Math.max(0, Math.round((totalAmount - effectiveAmountPaid) * 100) / 100),
    [totalAmount, effectiveAmountPaid],
  );

  const handleProductSelect = (prodIdStr: string) => {
    if (!prodIdStr) {
      setSelectedProductId('');
      setSelectedSku('');
      setDraftPrice('');
      setDraftCost('');
      return;
    }
    const pid = Number(prodIdStr);
    setSelectedProductId(pid);
    const prod = catalogProducts.find((p) => p.id === pid);
    if (prod && prod.variants.length > 0) {
      const preferred =
        prod.variants.find((v) => v.stock > 0) ?? prod.variants[0];
      setSelectedSku(preferred.sku);
      setDraftPrice(
        draftIsGift || isWholeOrderGift
          ? '0'
          : String(preferred.discountedPrice ?? preferred.sellingPrice),
      );
      setDraftCost(String(preferred.purchasePrice ?? 0));
    } else {
      setSelectedSku('');
      setDraftPrice('');
      setDraftCost('');
    }
  };

  const handleVariantSelect = (sku: string) => {
    setSelectedSku(sku);
    const variant = selectedProduct?.variants.find((v) => v.sku === sku);
    if (variant) {
      setDraftPrice(
        draftIsGift || isWholeOrderGift
          ? '0'
          : String(variant.discountedPrice ?? variant.sellingPrice),
      );
      setDraftCost(String(variant.purchasePrice ?? 0));
    }
  };

  const handleToggleDraftGift = (checked: boolean) => {
    setDraftIsGift(checked);
    if (checked) {
      setDraftPrice('0');
    } else if (selectedVariant) {
      setDraftPrice(
        String(selectedVariant.discountedPrice ?? selectedVariant.sellingPrice),
      );
    }
  };

  const handleAddItem = () => {
    setErrorMsg(null);
    const qty = parseInt(draftQty, 10);
    const isGiftItem = draftIsGift || isWholeOrderGift;
    const price = isGiftItem ? 0 : parseFloat(draftPrice);
    const cost = draftCost.trim() ? parseFloat(draftCost) : 0;

    if (isNaN(qty) || qty <= 0) {
      setErrorMsg('La cantidad debe ser mayor a 0.');
      return;
    }
    if (isNaN(price) || price < 0) {
      setErrorMsg('Ingresa un precio unitario válido (>= 0).');
      return;
    }

    if (itemMode === 'catalog') {
      if (!selectedProduct || !selectedVariant) {
        setErrorMsg('Selecciona un producto y su variante (color/talla).');
        return;
      }

      const existingQtyForSku = items
        .filter((i) => i.variantSku === selectedVariant.sku)
        .reduce((s, i) => s + i.quantity, 0);

      if (deductStock && existingQtyForSku + qty > selectedVariant.stock) {
        setErrorMsg(
          `Stock insuficiente para ${selectedProduct.name} (${selectedVariant.color} / ${selectedVariant.size || 'STD'}). Disponible: ${selectedVariant.stock}.`,
        );
        return;
      }

      setItems((prev) => [
        ...prev,
        {
          key: `${selectedVariant.sku}-${Date.now()}`,
          mode: 'catalog',
          productId: selectedProduct.id,
          productName: selectedProduct.name,
          variantSku: selectedVariant.sku,
          variantLabel: `${selectedVariant.color}${selectedVariant.size ? ` / ${selectedVariant.size}` : ''}`,
          availableStock: selectedVariant.stock,
          quantity: qty,
          unitPrice: Math.round(price * 100) / 100,
          unitCost:
            Math.round((Number(selectedVariant.purchasePrice) || 0) * 100) /
            100,
          isGift: isGiftItem,
        },
      ]);
      setDraftQty('1');
      setDraftIsGift(false);
    } else {
      if (!customItemName.trim()) {
        setErrorMsg('Escribe la descripción del producto o concepto libre.');
        return;
      }
      setItems((prev) => [
        ...prev,
        {
          key: `custom-${Date.now()}`,
          mode: 'custom',
          productName: customItemName.trim(),
          quantity: qty,
          unitPrice: Math.round(price * 100) / 100,
          unitCost: !isNaN(cost) && cost >= 0 ? Math.round(cost * 100) / 100 : 0,
          isGift: isGiftItem,
        },
      ]);
      setCustomItemName('');
      setDraftQty('1');
      setDraftPrice('');
      setDraftCost('');
      setDraftIsGift(false);
    }
  };

  const handleRemoveItem = (key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  };

  const handleSubmit = async () => {
    setErrorMsg(null);
    if (items.length === 0) {
      setErrorMsg('Agrega al menos un artículo a la venta antes de guardar.');
      return;
    }

    if (!isWholeOrderGift && isPartialPayment) {
      const parsedPaid = parseFloat(amountPaidInput || '0');
      if (isNaN(parsedPaid) || parsedPaid < 0 || parsedPaid > totalAmount) {
        setErrorMsg(
          `El monto abonado debe estar entre S/ 0.00 y S/ ${totalAmount.toFixed(2)}.`,
        );
        return;
      }
    }

    const desiredStatus: OrderStatus = isDeliveredToCustomer
      ? 'DELIVERED'
      : balanceDue > 0
        ? 'PENDING'
        : 'PAID';

    try {
      const created = await createManualOrder({
        customerName: customerName.trim() || 'Cliente Mostrador',
        customerPhone: customerPhone.trim() || undefined,
        paymentMethod,
        amountPaid: effectiveAmountPaid,
        status: desiredStatus,
        shippingAddress: shippingAddress.trim() || undefined,
        notes: notes.trim() || undefined,
        deductStock,
        isGiftOrder: isWholeOrderGift,
        items: items.map((item) => ({
          ...(item.mode === 'catalog'
            ? { productId: item.productId, variantSku: item.variantSku }
            : { customItemName: item.productName }),
          quantity: item.quantity,
          unitPrice: isWholeOrderGift || item.isGift ? 0 : item.unitPrice,
          unitCost: item.unitCost,
          isGift: isWholeOrderGift || item.isGift,
        })),
      }).unwrap();

      dispatch(productApi.util.invalidateTags(['Product']));
      dispatch(dashboardApi.util.invalidateTags(['Dashboard']));
      dispatch(customerApi.util.invalidateTags(['Customer']));

      if (onSuccess && created?.id) {
        onSuccess(created.id);
      }
      onClose();
    } catch (error: unknown) {
      const errData = (
        error as {
          data?: { message?: string | string[]; error?: { message?: string } };
        }
      )?.data;
      const rawMsg = errData?.error?.message || errData?.message;
      const message = Array.isArray(rawMsg)
        ? rawMsg.join(', ')
        : rawMsg || 'Error al registrar la venta manual.';
      setErrorMsg(message);
    }
  };

  return {
    customerName,
    setCustomerName,
    customerPhone,
    setCustomerPhone,
    paymentMethod,
    setPaymentMethod,
    shippingAddress,
    setShippingAddress,
    notes,
    setNotes,
    deductStock,
    setDeductStock,
    isDeliveredToCustomer,
    setIsDeliveredToCustomer,
    isPartialPayment,
    setIsPartialPayment,
    amountPaidInput,
    setAmountPaidInput,
    itemMode,
    setItemMode,
    productSearch,
    setProductSearch,
    selectedProductId,
    selectedProduct,
    selectedSku,
    customItemName,
    setCustomItemName,
    draftQty,
    setDraftQty,
    draftPrice,
    setDraftPrice,
    draftCost,
    setDraftCost,
    draftIsGift,
    handleToggleDraftGift,
    catalogProducts,
    isSearchingProducts,
    items,
    errorMsg,
    isCreating,
    isWholeOrderGift,
    totalAmount,
    totalGiftCostLoss,
    effectiveAmountPaid,
    balanceDue,
    handleProductSelect,
    handleVariantSelect,
    handleAddItem,
    handleRemoveItem,
    handleSubmit,
  };
}
