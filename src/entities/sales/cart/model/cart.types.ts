export interface CartItemDto {
  sessionId: string;
  userId?: number;
  variantSku: string;
  quantity: number;
  unitPrice: number;
  productId: number;
}

export interface CheckoutResponse {
  clientSecret: string;
}