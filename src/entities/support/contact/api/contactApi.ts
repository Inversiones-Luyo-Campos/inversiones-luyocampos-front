import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../../../../shared/api/baseApi';

export interface ContactRequest {
  name: string;
  email: string;
  message: string;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface ContactMessagesResponse {
  data: ContactMessage[];
  total: number;
}

export interface GetMessagesArgs {
  page?: number;
  limit?: number;
  is_read?: boolean;
}

export const contactApi = createApi({
  reducerPath: 'contactApi',
  baseQuery,
  tagTypes: ['ContactMessage'],
  endpoints: (builder) => ({
    getMessages: builder.query<ContactMessagesResponse, GetMessagesArgs | void>({
      query: (params) => {
        let url = '/admin/contact';
        if (params) {
          const query = new URLSearchParams();
          if (params.page !== undefined) query.append('page', params.page.toString());
          if (params.limit !== undefined) query.append('limit', params.limit.toString());
          if (params.is_read !== undefined) query.append('is_read', params.is_read.toString());
          const q = query.toString();
          if (q) url += `?${q}`;
        }
        return url;
      },
      transformResponse: (response: { data?: { data: ContactMessage[]; meta?: { total: number } } }) => {
        // El backend devuelve { success: true, data: { data: [...], meta: { total: ... } } }
        if (response?.data?.data) {
          return {
            data: response.data.data,
            total: response.data.meta?.total || 0,
          };
        }
        return { data: [], total: 0 };
      },
      providesTags: ['ContactMessage'],
    }),
    markAsRead: builder.mutation<void, number>({
      query: (id) => ({
        url: `/admin/contact/${id}/read`,
        method: 'PATCH',
      }),
      invalidatesTags: ['ContactMessage'],
    }),
    sendMessage: builder.mutation<void, ContactRequest>({
      query: (body) => ({
        url: '/contact',
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const { useSendMessageMutation, useGetMessagesQuery, useMarkAsReadMutation } = contactApi;
