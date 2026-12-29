import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../../../shared/api/baseApi';
import type { 
  Ticket, 
  PaginatedResult, 
  CreateTicketPayload, 
  UpdateTicketStatusPayload,
  TicketMessage
} from '../model/types';

interface TicketResponseWrapper<T> {
  success: boolean;
  data: T;
  path: string;
  timestamp: string;
}

export const ticketApi = createApi({
  reducerPath: 'ticketApi',
  baseQuery,
  tagTypes: ['Ticket', 'Order', 'TicketMessage'],
  endpoints: (builder) => ({
    createTicket: builder.mutation<unknown, CreateTicketPayload>({
      query: (body) => ({
        url: `/profile/tickets`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Ticket', 'Order'],
    }),
    
    getMyTickets: builder.query<PaginatedResult<Ticket>, { page?: number; limit?: number }>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params.page) queryParams.append('page', params.page.toString());
        if (params.limit) queryParams.append('limit', params.limit.toString());
        return `/profile/tickets?${queryParams.toString()}`;
      },
      providesTags: ['Ticket'],
      transformResponse: (response: unknown) => {
        const res = response as TicketResponseWrapper<PaginatedResult<Ticket>>;
        if (res.data && typeof res.data === 'object' && 'data' in res.data) {
          return (res.data as unknown as Record<string, unknown>).data as PaginatedResult<Ticket>;
        }
        return res.data;
      },
    }),
    
    getAllAdminTickets: builder.query<PaginatedResult<Ticket>, { page?: number; limit?: number; orderId?: string }>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params.page) queryParams.append('page', params.page.toString());
        if (params.limit) queryParams.append('limit', params.limit.toString());
        if (params.orderId) queryParams.append('orderId', params.orderId);
        return `/admin/tickets?${queryParams.toString()}`;
      },
      providesTags: ['Ticket'],
      transformResponse: (response: unknown) => {
        const res = response as TicketResponseWrapper<PaginatedResult<Ticket>>;
        if (res.data && typeof res.data === 'object' && 'data' in res.data) {
          return (res.data as unknown as Record<string, unknown>).data as PaginatedResult<Ticket>;
        }
        return res.data;
      },
    }),

    updateTicketStatus: builder.mutation<unknown, UpdateTicketStatusPayload>({
      query: ({ id, ...body }) => ({
        url: `/admin/tickets/${id}/status`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Ticket', 'Order'],
    }),

    createManualReturn: builder.mutation<
      unknown,
      {
        orderId: number;
        reason: string;
        preferredSolution: 'CAMBIO' | 'REEMBOLSO';
        restoreStock?: boolean;
        returnedItemIds?: number[];
      }
    >({
      query: (body) => ({
        url: '/admin/tickets/manual',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Ticket', 'Order'],
    }),

    getAdminTicketMessages: builder.query<TicketMessage[], number>({
      query: (id) => `/admin/tickets/${id}/messages`,
      providesTags: (_result, _error, id) => [{ type: 'TicketMessage', id }],
      transformResponse: (response: unknown) => {
        const res = response as TicketResponseWrapper<TicketMessage[]>;
        const data = res.data;
        if (Array.isArray(data)) return data;
        if (data && typeof data === 'object' && 'data' in data && Array.isArray((data as unknown as Record<string, unknown>).data)) {
          return (data as unknown as Record<string, unknown>).data as TicketMessage[];
        }
        return [];
      },
    }),

    sendAdminTicketMessage: builder.mutation<unknown, { id: number; message: string }>({
      query: ({ id, message }) => ({
        url: `/admin/tickets/${id}/messages`,
        method: 'POST',
        body: { message },
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'TicketMessage', id }],
    }),

    getMyTicketMessages: builder.query<TicketMessage[], number>({
      query: (id) => `/profile/tickets/${id}/messages`,
      providesTags: (_result, _error, id) => [{ type: 'TicketMessage', id }],
      transformResponse: (response: unknown) => {
        const res = response as TicketResponseWrapper<TicketMessage[]>;
        const data = res.data;
        if (Array.isArray(data)) return data;
        if (data && typeof data === 'object' && 'data' in data && Array.isArray((data as unknown as Record<string, unknown>).data)) {
          return (data as unknown as Record<string, unknown>).data as TicketMessage[];
        }
        return [];
      },
    }),

    sendMyTicketMessage: builder.mutation<unknown, { id: number; message: string }>({
      query: ({ id, message }) => ({
        url: `/profile/tickets/${id}/messages`,
        method: 'POST',
        body: { message },
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'TicketMessage', id }],
    }),
  }),
});

export const {
  useCreateTicketMutation,
  useGetMyTicketsQuery,
  useGetAllAdminTicketsQuery,
  useUpdateTicketStatusMutation,
  useCreateManualReturnMutation,
  useGetAdminTicketMessagesQuery,
  useSendAdminTicketMessageMutation,
  useGetMyTicketMessagesQuery,
  useSendMyTicketMessageMutation,
} = ticketApi;
