import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../../../../shared/api/baseApi';
import type { LowStockVariant, AdjustStockPayload, AdjustStockResponse } from '../model/types';

export const inventoryApi = createApi({
  reducerPath: 'inventoryApi',
  baseQuery,
  tagTypes: ['Inventory', 'Product'],
  endpoints: (builder) => ({
    getLowStockAlerts: builder.query<LowStockVariant[], { threshold?: number } | void>({
      query: (params) => {
        const urlParams = new URLSearchParams();
        if (params && 'threshold' in params && params.threshold) {
          urlParams.append('threshold', params.threshold.toString());
        }
        return {
          url: `/admin/inventory/low-stock?${urlParams.toString()}`,
          method: 'GET',
        };
      },
      providesTags: ['Inventory'],
      transformResponse: (response: { data?: LowStockVariant[] } | LowStockVariant[]) => {
        if (Array.isArray(response)) return response;
        return response.data || [];
      },
    }),
    adjustStock: builder.mutation<AdjustStockResponse, { productId: number; sku: string; payload: AdjustStockPayload }>({
      query: ({ productId, sku, payload }) => ({
        url: `/admin/inventory/products/${productId}/variants/${sku}/adjust`,
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: ['Inventory', 'Product'],
    }),
  }),
});

export const { useGetLowStockAlertsQuery, useAdjustStockMutation } = inventoryApi;
