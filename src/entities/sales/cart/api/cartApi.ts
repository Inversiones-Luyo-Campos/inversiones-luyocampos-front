import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../../../../shared/api/baseApi';
import type { CartItemDto, CheckoutResponse } from '../model/cart.types';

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
    checkoutCart: builder.mutation<CheckoutResponse, string>({
      query: (sessionId: string) => ({
        url: `/cart/checkout/${sessionId}`,
        method: 'POST',
      }),
    }),
  }),
});

export const { useAddToCartMutation, useCheckoutCartMutation } = cartApi;
