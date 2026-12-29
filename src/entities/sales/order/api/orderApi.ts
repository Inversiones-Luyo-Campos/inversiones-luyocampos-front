import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../../../../shared/api/baseApi';
import type {
  Order,
  PaginatedResult,
  GetOrdersParams,
  OrderStatus,
  CreateManualOrderPayload,
  RegisterManualPaymentPayload,
  UpdateManualOrderPayload,
} from '../model/types';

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
        if (params.source) queryParams.append('source', params.source);
        if (params.hasBalanceDue !== undefined) {
          queryParams.append('hasBalanceDue', String(params.hasBalanceDue));
        }
        if (params.search && params.search.trim()) {
          queryParams.append('search', params.search.trim());
        }
        if (params.startDate) {
          queryParams.append('startDate', params.startDate);
        }
        if (params.endDate) {
          queryParams.append('endDate', params.endDate);
        }

        return `/admin/orders?${queryParams.toString()}`;
      },
      providesTags: ['Order'],
      transformResponse: (response: unknown) => {
        const res = response as OrderResponseWrapper<PaginatedResult<Order>>;
        if (res.data && typeof res.data === 'object' && 'data' in res.data) {
          return (res.data as unknown as Record<string, unknown>)
            .data as PaginatedResult<Order>;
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
          return (res.data as unknown as Record<string, unknown>)
            .data as PaginatedResult<Order>;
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
    createManualOrder: builder.mutation<Order, CreateManualOrderPayload>({
      query: (body) => ({
        url: '/admin/orders/manual',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Order'],
      transformResponse: (response: unknown) => {
        const res = response as OrderResponseWrapper<Order>;
        if (res.data && typeof res.data === 'object' && 'data' in res.data) {
          return (res.data as unknown as Record<string, unknown>).data as Order;
        }
        return res.data;
      },
    }),
    registerManualPayment: builder.mutation<
      Order,
      { id: number; payload: RegisterManualPaymentPayload }
    >({
      query: ({ id, payload }) => ({
        url: `/admin/orders/${id}/payment`,
        method: 'PATCH',
        body: payload,
      }),
      invalidatesTags: (_res, _err, { id }) => ['Order', { type: 'Order', id }],
      transformResponse: (response: unknown) => {
        const res = response as OrderResponseWrapper<Order>;
        if (res.data && typeof res.data === 'object' && 'data' in res.data) {
          return (res.data as unknown as Record<string, unknown>).data as Order;
        }
        return res.data;
      },
    }),
    updateManualOrder: builder.mutation<
      Order,
      { id: number; payload: UpdateManualOrderPayload }
    >({
      query: ({ id, payload }) => ({
        url: `/admin/orders/${id}/manual`,
        method: 'PATCH',
        body: payload,
      }),
      invalidatesTags: (_res, _err, { id }) => ['Order', { type: 'Order', id }],
      transformResponse: (response: unknown) => {
        const res = response as OrderResponseWrapper<Order>;
        if (res.data && typeof res.data === 'object' && 'data' in res.data) {
          return (res.data as unknown as Record<string, unknown>).data as Order;
        }
        return res.data;
      },
    }),
    updateOrderStatus: builder.mutation<
      unknown,
      { id: number; status: OrderStatus }
    >({
      query: ({ id, status }) => ({
        url: `/admin/orders/${id}/status`,
        method: 'PATCH',
        body: { status },
      }),
      invalidatesTags: (_res, _err, { id }) => ['Order', { type: 'Order', id }],
    }),
    refundOrder: builder.mutation<unknown, number>({
      query: (id) => ({
        url: `/admin/orders/${id}/refund`,
        method: 'POST',
      }),
      invalidatesTags: (_res, _err, id) => ['Order', { type: 'Order', id }],
    }),
  }),
});

export const {
  useGetOrdersQuery,
  useGetOrderByIdQuery,
  useGetCustomerOrdersQuery,
  useGetCustomerOrderByIdQuery,
  useCreateManualOrderMutation,
  useRegisterManualPaymentMutation,
  useUpdateManualOrderMutation,
  useUpdateOrderStatusMutation,
  useRefundOrderMutation,
} = orderApi;
