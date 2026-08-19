export type DiscountType = 'PERCENTAGE' | 'FIXED_AMOUNT';

export interface Coupon {
  id: number;
  code: string;
  description?: string;
  discountType: DiscountType;
  discountValue: number;
  startDate: string;
  endDate: string;
  usageLimit?: number;
  timesUsed: number;
  minimumPurchaseAmount?: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCouponPayload {
  code: string;
  description?: string;
  discountType: DiscountType;
  discountValue: number;
  startDate: string;
  endDate: string;
  usageLimit?: number;
  minimumPurchaseAmount?: number;
}

export interface ApplyCouponPayload {
  code: string;
  cartTotal: number;
  hasActivePromotions: boolean;
  customerId?: number | string;
}

export interface ApplyCouponResponse {
  coupon: Coupon;
  finalDiscount: number;
}
