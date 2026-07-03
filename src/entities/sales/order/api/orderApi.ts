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

        return `/admin/orders?${queryParams.toString()}`;
      },
      providesTags: ['Order'],
      transformResponse: (response: OrderResponseWrapper<PaginatedResult<Order>>) => {
        return response.data;
      },
    }),
    getOrderById: builder.query<Order, number>({
      query: (id) => `/admin/orders/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Order', id }],
      transformResponse: (response: OrderResponseWrapper<Order>) => {
        return response.data;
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
  }),
});

export const {
  useGetOrdersQuery,
  useGetOrderByIdQuery,
  useUpdateOrderStatusMutation,
} = orderApi;
