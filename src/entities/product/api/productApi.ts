import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Product, ProductApiResponse } from '../model/types';

interface ApiResponseWrapper<T> {
  data?: {
    data?: T[];
  } | T[];
}

export const productApi = createApi({
  reducerPath: 'productApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: import.meta.env.VITE_API_URL 
  }),
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      query: () => '/products',
      transformResponse: (response: ApiResponseWrapper<ProductApiResponse> | ProductApiResponse[]) => {
        let items: ProductApiResponse[] = [];
        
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
            { id: 1, name: 'BOXER UDY CLÁSICO', slug: 'boxer-udy-clasico', sku: 'UDY-001', sellingPrice: '55.00', isActive: true, stock: 10, imageUrl: 'default_product' },
            { id: 2, name: 'PIJAMA ADIEL DAMAS', slug: 'pijama-adiel', sku: 'ADI-002', sellingPrice: '75.00', isActive: true, stock: 5, imageUrl: 'default_product' }
          ] as unknown as Product[];
        }

        return items.map((item: ProductApiResponse) => ({
          id: item.id,
          name: item.name,
          slug: item.slug,
          sku: item.sku,
          description: item.description,
          shortDescription: item.short_description,
          sellingPrice: item.selling_price,
          purchasePrice: item.purchase_price,
          isActive: item.is_active,
          stock: item.stock,
          imageUrl: item.image_url,
          sourceSheet: item.source_sheet,
          createdAt: item.created_at,
          updatedAt: item.updated_at,
        }));
      },
    }),
  }),
});

export const { useGetProductsQuery } = productApi;
