export interface LowStockVariant {
  productId: number;
  productName: string;
  variantSku: string;
  stock: number;
  imageUrl: string | null;
}

export interface AdjustStockPayload {
  quantity: number;
  reason: string;
}

export interface AdjustStockResponse {
  success: boolean;
  message?: string;
}
