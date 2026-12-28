import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../../../../shared/api/baseApi';
import type { ComplaintPayload, Complaint, ComplaintsResponse } from '../model/types';

export const complaintsApi = createApi({
  reducerPath: 'complaintsApi',
  baseQuery,
  tagTypes: ['Complaint'],
  endpoints: (builder) => ({
    createComplaint: builder.mutation<void, ComplaintPayload>({
      query: (body) => ({
        url: '/complaints',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Complaint'],
    }),
    getAdminComplaints: builder.query<ComplaintsResponse, { page?: number; limit?: number }>({
      query: (params) => {
        let url = '/admin/complaints';
        if (params) {
          const query = new URLSearchParams();
          if (params.page !== undefined) query.append('page', params.page.toString());
          if (params.limit !== undefined) query.append('limit', params.limit.toString());
          const q = query.toString();
          if (q) url += `?${q}`;
        }
        return url;
      },
      transformResponse: (response: { data?: ComplaintsResponse }) => {
        if (response?.data) return response.data;
        return { data: [], meta: { total: 0, page: 1, limit: 10, totalPages: 0 } };
      },
      providesTags: ['Complaint'],
    }),
    getAdminComplaintById: builder.query<Complaint, string>({
      query: (trackingCode) => `/admin/complaints/${trackingCode}`,
      transformResponse: (response: { data?: Complaint }) => {
        return response?.data as Complaint;
      },
      providesTags: (_result, _error, trackingCode) => [{ type: 'Complaint', id: trackingCode }],
    }),
    resolveComplaint: builder.mutation<void, { trackingCode: string; adminResponse: string }>({
      query: ({ trackingCode, adminResponse }) => ({
        url: `/admin/complaints/${trackingCode}/resolve`,
        method: 'PATCH',
        body: { adminResponse },
      }),
      invalidatesTags: ['Complaint'],
    }),
  }),
});

export const {
  useCreateComplaintMutation,
  useGetAdminComplaintsQuery,
  useGetAdminComplaintByIdQuery,
  useResolveComplaintMutation,
} = complaintsApi;
