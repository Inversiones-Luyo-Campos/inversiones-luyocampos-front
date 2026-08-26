export type OrderStatus = 'PENDING' | 'PAID' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'RETURN_REQUESTED' | 'REFUNDED';

export interface OrderItem {
  id: number;
  orderId: number;
  productId: number;
  variantSku: string;
  quantity: number;
  unitPrice: number;
  originalUnitPrice?: number;
  discountAmount?: number;
  promotionNames?: string[];
  productName?: string;
}

export interface Order {
  id: number;
  userId: number;
  status: OrderStatus;
  totalAmount: number;
  shippingAddress?: string;
  createdAt: string;
  updatedAt: string;
  items?: OrderItem[];

  user?: {
    id: number;
    firstName?: string;
    lastName?: string;
    email?: string;
  };
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface GetOrdersParams {
  page?: number;
  limit?: number;
  status?: OrderStatus;
  orderId?: string;
}
