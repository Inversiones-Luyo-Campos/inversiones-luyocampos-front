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
      transformResponse: (response: ApiResponseWrapper<{ message?: string; data?: DashboardStats } | DashboardStats>) => {
        // Backend now returns nested data object
        if (response.data && 'message' in response.data && 'data' in response.data) {
          return response.data.data as DashboardStats;
        }
        return response.data as DashboardStats;
      },
    }),
  }),
});

export const { useGetDashboardStatsQuery } = dashboardApi;
