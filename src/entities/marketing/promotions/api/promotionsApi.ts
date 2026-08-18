import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../../../../shared/api/baseApi';

export const PromotionTargetType = {
  ALL_PRODUCTS: 'ALL_PRODUCTS',
  CATEGORY: 'CATEGORY',
  PRODUCT: 'PRODUCT',
  CATALOG: 'CATALOG',
} as const;

export type PromotionTargetType = typeof PromotionTargetType[keyof typeof PromotionTargetType];

export const DiscountType = {
  PERCENTAGE: 'PERCENTAGE',
  FIXED_AMOUNT: 'FIXED_AMOUNT',
  N_X_M: 'N_X_M',
  BOGO: 'BOGO',
} as const;

export type DiscountType = typeof DiscountType[keyof typeof DiscountType];

export interface Promotion {
  id: number;
  name: string;
  description: string;
  discountType: DiscountType;
  discountValue: number;
  requiredQuantity?: number;
  rewardQuantity?: number;
  startDate: string;
  endDate: string;
  targetType: PromotionTargetType;
  targetIds: number[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePromotionPayload {
  name: string;
  description: string;
  discountType: DiscountType;
  discountValue: number;
  requiredQuantity?: number;
  rewardQuantity?: number;
  startDate: string;
  endDate: string;
  targetType: PromotionTargetType;
  targetIds: number[];
}

export interface UpdatePromotionPayload {
  name?: string;
  description?: string;
  discountType?: DiscountType;
  discountValue?: number;
  requiredQuantity?: number;
  rewardQuantity?: number;
  startDate?: string;
  endDate?: string;
  isActive?: boolean;
  targetType?: PromotionTargetType;
  targetIds?: number[];
}

export const promotionsApi = createApi({
  reducerPath: 'promotionsApi',
  baseQuery,
  tagTypes: ['Promotion', 'Product'],
  endpoints: (builder) => ({
    getActivePromotions: builder.query<Promotion[], void>({
      query: () => '/promotions/active',
      providesTags: ['Promotion'],
      transformResponse: (response: { data?: Promotion[] } | Promotion[]) => {
        if (Array.isArray(response)) return response;
        return response.data || [];
      },
    }),
    getAllAdminPromotions: builder.query<Promotion[], void>({
      query: () => '/admin/promotions',
      providesTags: ['Promotion'],
      transformResponse: (response: { data?: Promotion[] } | Promotion[]) => {
        if (Array.isArray(response)) return response;
        return response.data || [];
      },
    }),
    createPromotion: builder.mutation<{ message: string }, CreatePromotionPayload>({
      query: (payload) => ({
        url: '/admin/promotions',
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: ['Promotion', 'Product'],
    }),
    updatePromotion: builder.mutation<Promotion, { id: number; data: UpdatePromotionPayload }>({
      query: ({ id, data }) => ({
        url: `/admin/promotions/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Promotion', 'Product'],
    }),
    deletePromotion: builder.mutation<{ message: string }, number>({
      query: (id) => ({
        url: `/admin/promotions/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Promotion', 'Product'],
    }),
  }),
});

export const { 
  useGetActivePromotionsQuery, 
  useGetAllAdminPromotionsQuery,
  useCreatePromotionMutation,
  useUpdatePromotionMutation,
  useDeletePromotionMutation
} = promotionsApi;
