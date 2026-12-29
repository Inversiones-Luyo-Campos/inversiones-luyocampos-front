import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../../../../shared/api/baseApi';
import type { Catalog, CatalogApiResponse } from '../model/types';

interface PaginatedData<T> {
  data: T[];
  meta?: Record<string, unknown>;
}

interface ApiResponseWrapper<T> {
  success?: boolean;
  data?: T[] | PaginatedData<T>;
}

export const catalogApi = createApi({
  reducerPath: 'catalogApi',
  baseQuery,
  tagTypes: ['Catalog'],
  endpoints: (builder) => ({
    getCatalogs: builder.query<Catalog[], void>({
      query: () => '/catalogs',
      providesTags: ['Catalog'],
      transformResponse: (response: ApiResponseWrapper<CatalogApiResponse> | CatalogApiResponse[]) => {
        let items: CatalogApiResponse[] = [];
        
        if (Array.isArray(response)) {
          items = response;
        } else if (response?.data) {
          if (Array.isArray(response.data)) {
            items = response.data;
          } else if ('data' in response.data && Array.isArray(response.data.data)) {
            items = response.data.data;
          }
        }

        return items.map((item) => ({
          id: item.id,
          name: item.name,
          slug: item.slug,
          description: item.description,
          isActive: item.is_active,
        }));
      },
    }),
    createCatalog: builder.mutation<
      unknown,
      { name: string; slug: string; description?: string }
    >({
      query: (body) => ({
        url: '/admin/catalogs',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Catalog'],
    }),
    updateCatalog: builder.mutation<
      unknown,
      {
        id: number;
        data: { name: string; slug: string; description?: string; isActive?: boolean };
      }
    >({
      query: ({ id, data }) => ({
        url: `/admin/catalogs/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Catalog'],
    }),
    deleteCatalog: builder.mutation<unknown, number>({
      query: (id) => ({
        url: `/admin/catalogs/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Catalog'],
    }),
  }),
});

export const {
  useGetCatalogsQuery,
  useCreateCatalogMutation,
  useUpdateCatalogMutation,
  useDeleteCatalogMutation,
} = catalogApi;
