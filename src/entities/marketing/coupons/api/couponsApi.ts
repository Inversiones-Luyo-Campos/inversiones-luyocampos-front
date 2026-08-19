import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../../../../shared/api/baseApi';
import type { 
  Coupon, 
  CreateCouponPayload, 
  ApplyCouponPayload, 
  ApplyCouponResponse 
} from '../model/types';

export const couponsApi = createApi({
  reducerPath: 'couponsApi',
  baseQuery,
  tagTypes: ['Coupons'],
  endpoints: (builder) => ({
    getCoupons: builder.query<Coupon[], void>({
      query: () => '/admin/coupons',
      providesTags: ['Coupons'],
      transformResponse: (response: { data?: Coupon[] } | Coupon[]) => {
        if (Array.isArray(response)) return response;
        return response.data || [];
      },
    }),
    getCouponById: builder.query<Coupon, number>({
      query: (id) => `/admin/coupons/${id}`,
      providesTags: (result, error, id) => [{ type: 'Coupons', id }],
      transformResponse: (response: { data?: Coupon } | Coupon) => {
        return ('data' in response && response.data) ? response.data : (response as Coupon);
      },
    }),
    createCoupon: builder.mutation<Coupon, CreateCouponPayload>({
      query: (data) => ({
        url: '/admin/coupons',
        method: 'POST',
        body: {
          code: data.code,
          description: data.description,
          type: data.discountType,
          discount_value: data.discountValue,
          start_date: data.startDate,
          end_date: data.endDate,
          usage_limit: data.usageLimit,
          minimum_purchase_amount: data.minimumPurchaseAmount,
        },
      }),
      invalidatesTags: ['Coupons'],
      transformResponse: (response: { data?: Coupon } | Coupon) => {
        return ('data' in response && response.data) ? response.data : (response as Coupon);
      },
    }),
    updateCouponStatus: builder.mutation<Coupon, { id: number; is_active: boolean }>({
      query: ({ id, is_active }) => ({
        url: `/admin/coupons/${id}/status`,
        method: 'PUT',
        body: { is_active },
      }),
      invalidatesTags: ['Coupons'],
      transformResponse: (response: { data?: Coupon } | Coupon) => {
        return ('data' in response && response.data) ? response.data : (response as Coupon);
      },
    }),
    updateCoupon: builder.mutation<Coupon, { id: number; payload: Partial<CreateCouponPayload> }>({
      query: ({ id, payload }) => ({
        url: `/admin/coupons/${id}`,
        method: 'PUT',
        body: {
          code: payload.code,
          description: payload.description,
          type: payload.discountType,
          discount_value: payload.discountValue,
          start_date: payload.startDate,
          end_date: payload.endDate,
          usage_limit: payload.usageLimit,
          minimum_purchase_amount: payload.minimumPurchaseAmount,
        },
      }),
      invalidatesTags: ['Coupons'],
      transformResponse: (response: { data?: Coupon } | Coupon) => {
        return ('data' in response && response.data) ? response.data : (response as Coupon);
      },
    }),
    deleteCoupon: builder.mutation<void, number>({
      query: (id) => ({
        url: `/admin/coupons/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Coupons'],
    }),
    applyCoupon: builder.mutation<ApplyCouponResponse, ApplyCouponPayload>({
      query: (data) => ({
        url: '/coupons/apply',
        method: 'POST',
        body: {
          code: data.code,
          cart_total: data.cartTotal,
          has_active_promotions: data.hasActivePromotions,
          customer_id: data.customerId,
        },
      }),
      transformResponse: (response: { data?: ApplyCouponResponse } | ApplyCouponResponse) => {
        return ('data' in response && response.data) ? response.data : (response as ApplyCouponResponse);
      },
    }),
  }),
});

export const {
  useGetCouponsQuery,
  useGetCouponByIdQuery,
  useCreateCouponMutation,
  useUpdateCouponStatusMutation,
  useUpdateCouponMutation,
  useDeleteCouponMutation,
  useApplyCouponMutation,
} = couponsApi;
