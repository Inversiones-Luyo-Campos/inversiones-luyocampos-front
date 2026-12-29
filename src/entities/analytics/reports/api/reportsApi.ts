import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../../../../shared/api/baseApi';
import type { SalesReportDataPoint, GetSalesReportParams } from '../model/types';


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
      transformResponse: (response: unknown) => {
        const res = response as { data?: { data?: SalesReportDataPoint[] } | SalesReportDataPoint[] };
        if (res.data && 'data' in res.data && Array.isArray(res.data.data)) {
          return res.data.data;
        }
        return Array.isArray(res.data) ? res.data : [];
      },
    }),
    exportSalesReport: builder.mutation<Blob, GetSalesReportParams | void>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params?.startDate) queryParams.append('startDate', params.startDate);
        if (params?.endDate) queryParams.append('endDate', params.endDate);
        if (params?.groupBy) queryParams.append('groupBy', params.groupBy);
        const qs = queryParams.toString();
        return {
          url: qs
            ? `/admin/reports/sales/export?${qs}`
            : '/admin/reports/sales/export',
          method: 'GET',
          responseHandler: (response) => response.blob(),
        };
      },
    }),
  }),
});

export const { useGetSalesReportQuery, useExportSalesReportMutation } = reportsApi;
