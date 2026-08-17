export interface CartItemDto {
  sessionId: string;
  userId?: number;
  variantSku: string;
  quantity: number;
  unitPrice: number;
  originalUnitPrice?: number;
  discountAmount?: number;
  promotionNames?: string[];
  productId: number;
}

export interface CheckoutResponse {
  clientSecret: string;
}

export interface PreviewCartItemInput {
  productId: number;
  variantSku: string;
  quantity: number;
  unitPrice: number;
}

export interface PreviewCartPayload {
  items: PreviewCartItemInput[];
}

export interface PreviewCartItemOutput {
  productId: number;
  variantSku: string;
  quantity: number;
  originalUnitPrice: number;
  discountAmount: number;
  finalUnitPrice: number;
  promotionNames?: string[];
}

export interface PreviewCartResponse {
  subtotal: number;
  totalDiscount: number;
  finalTotal: number;
  items: PreviewCartItemOutput[];
}