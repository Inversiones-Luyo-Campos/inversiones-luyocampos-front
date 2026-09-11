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
    checkoutCart: builder.mutation<CheckoutResponse, { 
      sessionId: string; 
      couponCode?: string;
      shippingAddress?: Record<string, unknown>;
      billingAddress?: Record<string, unknown>;
    }>({
      query: ({ sessionId, couponCode, shippingAddress, billingAddress }) => ({
        url: `/cart/checkout/${sessionId}`,
        method: 'POST',
        body: { 
          coupon_code: couponCode,
          shippingAddress,
          billingAddress
        },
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
