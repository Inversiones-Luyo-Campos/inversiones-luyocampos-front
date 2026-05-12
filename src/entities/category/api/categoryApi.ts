import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Category, CategoryApiResponse } from '../model/types';

interface ApiResponseWrapper<T> {
  data?: {
    data?: T[];
  } | T[];
}

export const categoryApi = createApi({
  reducerPath: 'categoryApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: import.meta.env.VITE_API_URL 
  }),
  endpoints: (builder) => ({
    getCategories: builder.query<Category[], void>({
      query: () => '/categories',
      transformResponse: (response: ApiResponseWrapper<CategoryApiResponse> | CategoryApiResponse[]) => {
        let items: CategoryApiResponse[] = [];
        
        if (Array.isArray(response)) {
          items = response;
        } else if ('data' in response && response.data) {
          if (Array.isArray(response.data)) {
            items = response.data;
          } else if ('data' in response.data && Array.isArray(response.data.data)) {
            items = response.data.data;
          }
        }

        if (items.length === 0) {
          return [
            { id: 1, name: 'MODA Y TEXTIL', slug: 'moda-y-textil', description: '', isActive: true, parentId: null },
            { id: 2, name: 'NOVEDADES E IMPORTACIONES', slug: 'novedades-e-importaciones', description: '', isActive: true, parentId: null }
          ] as unknown as Category[];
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
