import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../../../shared/api/baseApi';
import type { AuditLog, GetAuditLogsParams } from '../model/audit.types';

interface ApiResponseWrapper<T> {
  success: boolean;
  data: {
    message: string;
    data: T;
  };
  path: string;
  timestamp: string;
}

export const auditApi = createApi({
  reducerPath: 'auditApi',
  baseQuery,
  tagTypes: ['Audit'],
  endpoints: (builder) => ({
    getAuditLogs: builder.query<AuditLog[], GetAuditLogsParams | void>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params) {
          if (params.limit) queryParams.append('limit', params.limit.toString());
          if (params.userId) queryParams.append('userId', params.userId.toString());
          if (params.action) queryParams.append('action', params.action);
        }
        return `/admin/audit-logs?${queryParams.toString()}`;
      },
      providesTags: ['Audit'],
      transformResponse: (response: ApiResponseWrapper<AuditLog[]>) => {
        return response.data.data;
      },
    }),
  }),
});

export const { useGetAuditLogsQuery } = auditApi;
