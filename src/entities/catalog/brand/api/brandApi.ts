import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../../../../shared/api/baseApi';
import type { Brand } from '../model/types';

interface PaginatedData<T> {
  data: T[];
  meta?: Record<string, unknown>;
}

interface ApiResponseWrapper<T> {
  success?: boolean;
  data?: T[] | PaginatedData<T>;
}

export const brandApi = createApi({
  reducerPath: 'brandApi',
  baseQuery,
  tagTypes: ['Brand'],
  endpoints: (builder) => ({
    getAdminBrands: builder.query<Brand[], void>({
      query: () => '/admin/brands',
      providesTags: ['Brand'],
      transformResponse: (response: ApiResponseWrapper<Brand> | Brand[]) => {
        let items: Brand[] = [];
        if (Array.isArray(response)) {
          items = response;
        } else if (response?.data) {
          if (Array.isArray(response.data)) {
            items = response.data;
          } else if ('data' in response.data && Array.isArray(response.data.data)) {
            items = response.data.data;
          }
        }
        return items;
      },
    }),
    getActiveBrands: builder.query<Brand[], void>({
      query: () => '/brands',
      providesTags: ['Brand'],
      transformResponse: (response: ApiResponseWrapper<Brand> | Brand[]) => {
        let items: Brand[] = [];
        if (Array.isArray(response)) {
          items = response;
        } else if (response?.data) {
          if (Array.isArray(response.data)) {
            items = response.data;
          } else if ('data' in response.data && Array.isArray(response.data.data)) {
            items = response.data.data;
          }
        }
        return items;
      },
    }),
    createBrand: builder.mutation<Brand, { name: string; slug: string }>({
      query: (body) => ({
        url: '/admin/brands',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Brand'],
    }),
    updateBrand: builder.mutation<Brand, { id: number; name?: string; slug?: string; isActive?: boolean }>({
      query: ({ id, ...body }) => ({
        url: `/admin/brands/${id}`,
        method: 'PUT',
        body,
      }),
      invalidatesTags: ['Brand'],
    }),
    deleteBrand: builder.mutation<void, number>({
      query: (id) => ({
        url: `/admin/brands/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Brand'],
    }),
    uploadBrandImage: builder.mutation<void, { id: number; file: File }>({
      query: ({ id, file }) => {
        const formData = new FormData();
        formData.append('file', file);
        return {
          url: `/admin/brands/${id}/image`,
          method: 'POST',
          body: formData,
        };
      },
      invalidatesTags: ['Brand'],
    }),
  }),
});

export const {
  useGetAdminBrandsQuery,
  useGetActiveBrandsQuery,
  useCreateBrandMutation,
  useUpdateBrandMutation,
  useDeleteBrandMutation,
  useUploadBrandImageMutation,
} = brandApi;
