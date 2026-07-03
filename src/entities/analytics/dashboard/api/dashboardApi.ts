import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../../../../shared/api/baseApi';
import type { DashboardStats } from '../model/types';

interface ApiResponseWrapper<T> {
  success: boolean;
  data: T;
  path: string;
  timestamp: string;
}

export const dashboardApi = createApi({
  reducerPath: 'dashboardApi',
  baseQuery,
  tagTypes: ['Dashboard'],
  endpoints: (builder) => ({
    getDashboardStats: builder.query<DashboardStats, void>({
      query: () => '/admin/dashboard/stats',
      providesTags: ['Dashboard'],
      transformResponse: (response: ApiResponseWrapper<DashboardStats>) => {
        return response.data;
      },
    }),
  }),
});

export const { useGetDashboardStatsQuery } = dashboardApi;
