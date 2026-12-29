export type OrderStatus =
  | 'PENDING'
  | 'PAID'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'RETURN_REQUESTED'
  | 'REFUNDED';

export type OrderSource = 'WEB' | 'MANUAL' | 'HISTORICAL_EXCEL';

export interface OrderItem {
  id: number;
  orderId: number;
  productId: number | null;
  variantSku: string | null;
  quantity: number;
  unitPrice: number;
  unitCost?: number;
  isGift?: boolean;
  originalUnitPrice?: number | null;
  discountAmount?: number;
  promotionNames?: string[] | null;
  productName?: string;
  customItemName?: string | null;
}

export interface Order {
  id: number;
  userId: number | null;
  status: OrderStatus;
  source?: OrderSource;
  customerName?: string | null;
  customerPhone?: string | null;
  totalAmount: number;
  amountPaid?: number;
  balanceDue?: number;
  paymentMethod?: string | null;
  notes?: string | null;
  paymentIntentId?: string | null;
  shippingAddress?: string | null;
  billingAddress?: string | null;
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
  source?: OrderSource;
  hasBalanceDue?: boolean;
  search?: string;
  startDate?: string;
  endDate?: string;
}

export interface CreateManualOrderItemPayload {
  productId?: number;
  variantSku?: string;
  customItemName?: string;
  quantity: number;
  unitPrice: number;
  unitCost?: number;
  isGift?: boolean;
}

export interface CreateManualOrderPayload {
  userId?: number;
  customerName?: string;
  customerPhone?: string;
  items: CreateManualOrderItemPayload[];
  amountPaid?: number;
  paymentMethod?: string;
  status?: OrderStatus;
  shippingAddress?: string;
  notes?: string;
  deductStock?: boolean;
  isGiftOrder?: boolean;
  saleDate?: string;
}

export interface RegisterManualPaymentPayload {
  amount: number;
  paymentMethod?: string;
  notes?: string;
  markAsDeliveredWhenPaid?: boolean;
}

export interface UpdateManualOrderPayload {
  customerName?: string | null;
  customerPhone?: string | null;
  totalAmount?: number;
  amountPaid?: number;
  paymentMethod?: string | null;
  shippingAddress?: string | null;
  notes?: string | null;
  status?: OrderStatus;
}
