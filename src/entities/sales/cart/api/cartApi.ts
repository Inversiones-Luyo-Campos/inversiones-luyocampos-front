import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../../../../shared/api/baseApi';
import type { CartItemDto, CheckoutResponse, PreviewCartPayload, PreviewCartResponse } from '../model/cart.types';

export const cartApi = createApi({
  reducerPath: 'cartApi',
  baseQuery,
  endpoints: (builder) => ({
    addToCart: builder.mutation<void, CartItemDto>({
      query: (cartItem: CartItemDto) => ({
        url: '/cart/items',
        method: 'POST',
        body: cartItem,
      }),
    }),
    checkoutCart: builder.mutation<CheckoutResponse, { sessionId: string; couponCode?: string }>({
      query: ({ sessionId, couponCode }) => ({
        url: `/cart/checkout/${sessionId}`,
        method: 'POST',
        body: couponCode ? { coupon_code: couponCode } : {},
      }),
    }),
    previewCart: builder.mutation<PreviewCartResponse, PreviewCartPayload>({
      query: (payload) => ({
        url: '/cart/preview',
        method: 'POST',
        body: payload,
      }),
    }),
  }),
});

export const { useAddToCartMutation, useCheckoutCartMutation, usePreviewCartMutation } = cartApi;
