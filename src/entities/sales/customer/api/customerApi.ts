import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../../../../shared/api/baseApi';
import type { Customer, GetCustomersParams } from '../model/types';
import type { PaginatedResult } from '../../order/model/types';

interface ApiResponseWrapper<T> {
  success: boolean;
  data: T;
  path: string;
  timestamp: string;
}

export const customerApi = createApi({
  reducerPath: 'customerApi',
  baseQuery,
  tagTypes: ['Customer'],
  endpoints: (builder) => ({
    getCustomers: builder.query<PaginatedResult<Customer>, GetCustomersParams>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params.page) queryParams.append('page', params.page.toString());
        if (params.limit) queryParams.append('limit', params.limit.toString());
        if (params.search && params.search.trim()) {
          queryParams.append('search', params.search.trim());
        }
        return `/admin/customers?${queryParams.toString()}`;
      },
      providesTags: ['Customer'],
      transformResponse: (response: unknown) => {
        const res = response as ApiResponseWrapper<PaginatedResult<Customer>>;
        if (res.data && typeof res.data === 'object' && 'data' in res.data) {
          return (res.data as unknown as Record<string, unknown>).data as PaginatedResult<Customer>;
        }
        return res.data as PaginatedResult<Customer>;
      },
    }),
  }),
});

export const { useGetCustomersQuery } = customerApi;
