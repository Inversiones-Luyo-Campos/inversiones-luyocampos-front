import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../../../../shared/api/baseApi';
import type { Product, ProductApiResponse, CreateProductPayload, CreateProductResponse } from '../model/types';

interface PaginatedData<T> {
  data: T[];
  meta?: Record<string, unknown>;
}

interface ApiResponseWrapper<T> {
  success?: boolean;
  data?: T[] | PaginatedData<T>;
}

export const productApi = createApi({
  reducerPath: 'productApi',
  baseQuery,
  tagTypes: ['Product'],
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], { catalogId?: number } | void>({
      query: (params) => {
        if (params && params.catalogId) {
          return `/products?catalog_id=${params.catalogId}`;
        }
        return '/products';
      },
      providesTags: ['Product'],
      transformResponse: (response: ApiResponseWrapper<ProductApiResponse> | ProductApiResponse[]) => {
        let items: ProductApiResponse[] = [];
        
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
          return [] as Product[];
        }

        return items.map((item: ProductApiResponse) => ({
          id: item.id,
          catalogId: item.catalog_id,
          categoryId: item.category_id,
          code: item.code,
          name: item.name,
          variants: item.variants ? item.variants.map((v) => ({
            id: v.id,
            sku: v.sku,
            color: v.color,
            size: v.size,
            purchasePrice: v.purchase_price,
            sellingPrice: v.selling_price,
            stock: v.stock,
            imageUrl: v.image_url,
            createdAt: v.created_at,
            updatedAt: v.updated_at,
            discountedPrice: v.discounted_price,
            activePromotionName: v.active_promotion_name,
          })) : [],
          imageUrls: item.image_urls || [],
          createdAt: item.created_at,
          updatedAt: item.updated_at,
        }));
      },
    }),
    createProduct: builder.mutation<CreateProductResponse, CreateProductPayload>({
      query: (body) => ({
        url: '/admin/products',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Product'],
    }),
    uploadProductImage: builder.mutation<unknown, { id: number; file: File }>({
      query: ({ id, file }) => {
        const formData = new FormData();
        formData.append('file', file);
        return {
          url: `/admin/products/${id}/images`,
          method: 'POST',
          body: formData,
        };
      },
      invalidatesTags: ['Product'],
    }),
    uploadVariantImage: builder.mutation<unknown, { id: number; sku: string; file: File }>({
      query: ({ id, sku, file }) => {
        const formData = new FormData();
        formData.append('file', file);
        return {
          url: `/admin/products/${id}/variants/${sku}/image`,
          method: 'POST',
          body: formData,
        };
      },
      invalidatesTags: ['Product'],
    }),
    updateProduct: builder.mutation<unknown, { id: number; data: CreateProductPayload }>({
      query: ({ id, data }) => ({
        url: `/admin/products/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Product'],
    }),
    deleteProduct: builder.mutation<unknown, number>({
      query: (id) => ({
        url: `/admin/products/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Product'],
    }),
    getNextProductCode: builder.query<{ success: boolean; data: { code: string } }, number>({
      query: (categoryId) => `/admin/products/next-code?categoryId=${categoryId}`,
    }),
  }),
});

export const { 
  useGetProductsQuery, 
  useCreateProductMutation, 
  useUploadProductImageMutation, 
  useUploadVariantImageMutation, 
  useUpdateProductMutation, 
  useDeleteProductMutation,
  useLazyGetNextProductCodeQuery
} = productApi;
