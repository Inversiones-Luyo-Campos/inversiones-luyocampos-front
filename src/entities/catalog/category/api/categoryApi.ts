import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../../../../shared/api/baseApi';
import type { Category, CategoryApiResponse } from '../model/types';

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
  endpoints: (builder) => ({
    getCategories: builder.query<Category[], void>({
      query: () => '/categories',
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
          createdAt: item.created_at,
          updatedAt: item.updated_at,
        }));
      },
    }),
  }),
});

export const { useGetCategoriesQuery } = categoryApi;
