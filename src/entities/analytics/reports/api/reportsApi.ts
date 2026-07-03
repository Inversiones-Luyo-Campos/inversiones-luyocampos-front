import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../../../../shared/api/baseApi';
import type { SalesReportDataPoint, GetSalesReportParams } from '../model/types';

interface ApiResponseWrapper<T> {
  success: boolean;
  data: T;
  path: string;
  timestamp: string;
}

export const reportsApi = createApi({
  reducerPath: 'reportsApi',
  baseQuery,
  tagTypes: ['Reports'],
  endpoints: (builder) => ({
    getSalesReport: builder.query<SalesReportDataPoint[], GetSalesReportParams>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params.startDate) queryParams.append('startDate', params.startDate);
        if (params.endDate) queryParams.append('endDate', params.endDate);
        if (params.groupBy) queryParams.append('groupBy', params.groupBy);
        
        return `/admin/reports/sales?${queryParams.toString()}`;
      },
      providesTags: ['Reports'],
      transformResponse: (response: ApiResponseWrapper<SalesReportDataPoint[]>) => {
        return response.data;
      },
    }),
  }),
});

export const { useGetSalesReportQuery } = reportsApi;
