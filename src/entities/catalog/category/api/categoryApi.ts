import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../../../../shared/api/baseApi';
import type { Category, CategoryApiResponse, CreateCategoryPayload, UpdateCategoryPayload } from '../model/types';

interface PaginatedData<T> {
  data: T[];
  meta?: Record<string, unknown>;
}

interface ApiResponseWrapper<T> {
  success?: boolean;
  data?: T[] | PaginatedData<T>;
}

export const categoryApi = createApi({
  reducerPath: 'categoryApi',
  baseQuery,
  tagTypes: ['Category'],
  endpoints: (builder) => ({
    getCategories: builder.query<Category[], { catalogId?: number } | void>({
      query: (arg) => arg?.catalogId ? `/categories?catalog_id=${arg.catalogId}` : '/categories',
      providesTags: ['Category'],
      transformResponse: (response: ApiResponseWrapper<CategoryApiResponse> | CategoryApiResponse[]) => {
        let items: CategoryApiResponse[] = [];
        
        if (Array.isArray(response)) {
          items = response;
        } else if (response?.data) {
          if (Array.isArray(response.data)) {
            items = response.data;
          } else if ('data' in response.data && Array.isArray(response.data.data)) {
            items = response.data.data;
          }
        }

        if (items.length === 0) {
          return [] as Category[];
        }

        return items.map((item: CategoryApiResponse) => ({
          id: item.id,
          name: item.name,
          slug: item.slug,
          description: item.description,
          isActive: item.is_active,
          parentId: item.parent_id,
          catalogId: item.catalog_id,
          catalog_name: item.catalog_name,
          prefix: item.prefix,
          createdAt: item.created_at,
          updatedAt: item.updated_at,
        }));
      },
    }),
    createCategory: builder.mutation<unknown, CreateCategoryPayload>({
      query: (body) => ({
        url: '/admin/categories',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Category'],
    }),
    updateCategory: builder.mutation<unknown, { id: number; data: UpdateCategoryPayload }>({
      query: ({ id, data }) => ({
        url: `/admin/categories/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Category'],
    }),
    deleteCategory: builder.mutation<unknown, number>({
      query: (id) => ({
        url: `/admin/categories/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Category'],
    }),
  }),
});

export const { 
  useGetCategoriesQuery, 
  useCreateCategoryMutation, 
  useUpdateCategoryMutation,
  useDeleteCategoryMutation 
} = categoryApi;
