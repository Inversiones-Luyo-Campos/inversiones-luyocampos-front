import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../../../../shared/api/baseApi';
import type { Order, PaginatedResult, GetOrdersParams, OrderStatus } from '../model/types';

interface OrderResponseWrapper<T> {
  success: boolean;
  data: T;
  path: string;
  timestamp: string;
}

export const orderApi = createApi({
  reducerPath: 'orderApi',
  baseQuery,
  tagTypes: ['Order'],
  endpoints: (builder) => ({
    getOrders: builder.query<PaginatedResult<Order>, GetOrdersParams>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params.page) queryParams.append('page', params.page.toString());
        if (params.limit) queryParams.append('limit', params.limit.toString());
        if (params.status) queryParams.append('status', params.status);
        if (params.orderId) queryParams.append('orderId', params.orderId);

        return `/admin/orders?${queryParams.toString()}`;
      },
      providesTags: ['Order'],
      transformResponse: (response: unknown) => {
        const res = response as OrderResponseWrapper<PaginatedResult<Order>>;
        if (res.data && typeof res.data === 'object' && 'data' in res.data) {
          return (res.data as unknown as Record<string, unknown>).data as PaginatedResult<Order>;
        }
        return res.data;
      },
    }),
    getOrderById: builder.query<Order, number>({
      query: (id) => `/admin/orders/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Order', id }],
      transformResponse: (response: unknown) => {
        const res = response as OrderResponseWrapper<Order>;
        if (res.data && typeof res.data === 'object' && 'data' in res.data) {
          return (res.data as unknown as Record<string, unknown>).data as Order;
        }
        return res.data;
      },
    }),
    getCustomerOrders: builder.query<PaginatedResult<Order>, GetOrdersParams>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params.page) queryParams.append('page', params.page.toString());
        if (params.limit) queryParams.append('limit', params.limit.toString());

        return `/profile/orders?${queryParams.toString()}`;
      },
      providesTags: ['Order'],
      transformResponse: (response: unknown) => {
        const res = response as OrderResponseWrapper<PaginatedResult<Order>>;
        if (res.data && typeof res.data === 'object' && 'data' in res.data) {
          return (res.data as unknown as Record<string, unknown>).data as PaginatedResult<Order>;
        }
        return res.data;
      },
    }),
    getCustomerOrderById: builder.query<Order, number>({
      query: (id) => `/profile/orders/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Order', id }],
      transformResponse: (response: unknown) => {
        const res = response as OrderResponseWrapper<Order>;
        if (res.data && typeof res.data === 'object' && 'data' in res.data) {
          return (res.data as unknown as Record<string, unknown>).data as Order;
        }
        return res.data;
      },
    }),
    updateOrderStatus: builder.mutation<unknown, { id: number; status: OrderStatus }>({
      query: ({ id, status }) => ({
        url: `/admin/orders/${id}/status`,
        method: 'PATCH',
        body: { status },
      }),
      invalidatesTags: ['Order'],
    }),
    refundOrder: builder.mutation<unknown, number>({
      query: (id) => ({
        url: `/admin/orders/${id}/refund`,
        method: 'POST',
      }),
      invalidatesTags: ['Order'],
    }),
  }),
});

export const {
  useGetOrdersQuery,
  useGetOrderByIdQuery,
  useGetCustomerOrdersQuery,
  useGetCustomerOrderByIdQuery,
  useUpdateOrderStatusMutation,
  useRefundOrderMutation,
} = orderApi;
