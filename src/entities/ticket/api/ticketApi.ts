import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../../../shared/api/baseApi';
import type { 
  Ticket, 
  PaginatedResult, 
  CreateTicketPayload, 
  UpdateTicketStatusPayload 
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
  tagTypes: ['Ticket', 'Order'],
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
        if (res.data && 'data' in (res.data as Record<string, unknown>)) {
          return (res.data as Record<string, unknown>).data as PaginatedResult<Ticket>;
        }
        return res.data;
      },
    }),
    
    getAllAdminTickets: builder.query<PaginatedResult<Ticket>, { page?: number; limit?: number }>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params.page) queryParams.append('page', params.page.toString());
        if (params.limit) queryParams.append('limit', params.limit.toString());
        return `/admin/tickets?${queryParams.toString()}`;
      },
      providesTags: ['Ticket'],
      transformResponse: (response: unknown) => {
        const res = response as TicketResponseWrapper<PaginatedResult<Ticket>>;
        if (res.data && 'data' in (res.data as Record<string, unknown>)) {
          return (res.data as Record<string, unknown>).data as PaginatedResult<Ticket>;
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
  }),
});

export const {
  useCreateTicketMutation,
  useGetMyTicketsQuery,
  useGetAllAdminTicketsQuery,
  useUpdateTicketStatusMutation,
} = ticketApi;
