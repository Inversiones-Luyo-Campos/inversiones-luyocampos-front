import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../../../../shared/api/baseApi';

export interface AdminNotification {
  id: number;
  type: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export const notificationsApi = createApi({
  reducerPath: 'notificationsApi',
  baseQuery,
  tagTypes: ['Notifications'],
  endpoints: (builder) => ({
    getNotifications: builder.query<AdminNotification[], void>({
      query: () => '/admin/notifications',
      providesTags: ['Notifications'],
      transformResponse: (response: { data?: AdminNotification[] } | AdminNotification[]) => {
        if (Array.isArray(response)) return response;
        if ('data' in response && Array.isArray(response.data)) return response.data;
        return [];
      }
    }),
    markAsRead: builder.mutation<void, number>({
      query: (id) => ({
        url: `/admin/notifications/${id}/read`,
        method: 'PUT',
      }),
      invalidatesTags: ['Notifications'],
    }),
    markAllAsRead: builder.mutation<void, void>({
      query: () => ({
        url: '/admin/notifications/read-all',
        method: 'PUT',
      }),
      invalidatesTags: ['Notifications'],
    }),
  }),
});

export const {
  useGetNotificationsQuery,
  useMarkAsReadMutation,
  useMarkAllAsReadMutation,
} = notificationsApi;
