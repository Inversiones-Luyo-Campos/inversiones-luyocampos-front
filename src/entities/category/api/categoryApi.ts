import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Category, CategoryApiResponse } from '../model/types';

export const categoryApi = createApi({
  reducerPath: 'categoryApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: import.meta.env.VITE_API_URL 
  }),
  endpoints: (builder) => ({
    getCategories: builder.query<Category[], void>({
      query: () => '/categories', // the user specified GET /api/categories. (VITE_API_URL should include /api)
      transformResponse: (response: any) => {
        // Handle standard wrapper if present, e.g., { data: CategoryApiResponse[] }
        const data = response.data || response;
        return data.map((item: CategoryApiResponse) => ({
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
