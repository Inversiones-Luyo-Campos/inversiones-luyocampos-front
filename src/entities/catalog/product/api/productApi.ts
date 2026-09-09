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
    getProducts: builder.query<Product[], { 
      catalogId?: number; 
      size?: string; 
      color?: string; 
      minPrice?: number; 
      maxPrice?: number;
      categoryId?: number | string;
      brandId?: number | string;
      sort?: string;
      name?: string;
      hasPromotion?: boolean;
    } | void>({
      query: (params) => {
        let url = '/products';
        if (params) {
          const queryParams = new URLSearchParams();
          if (params.catalogId) queryParams.append('catalog_id', params.catalogId.toString());
          if (params.categoryId) queryParams.append('category_id', params.categoryId.toString());
          if (params.brandId) queryParams.append('brand_id', params.brandId.toString());
          if (params.size) queryParams.append('size', params.size);
          if (params.color) queryParams.append('color', params.color);
          if (params.minPrice) queryParams.append('min_price', params.minPrice.toString());
          if (params.maxPrice) queryParams.append('max_price', params.maxPrice.toString());
          if (params.sort) queryParams.append('sort', params.sort);
          if (params.name) queryParams.append('name', params.name);
          if (params.hasPromotion !== undefined) queryParams.append('hasPromotion', params.hasPromotion.toString());
          
          const queryString = queryParams.toString();
          if (queryString) {
            url += `?${queryString}`;
          }
        }
        return url;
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
          brandId: item.brand_id,
          brand: item.brand ? {
            id: item.brand.id,
            name: item.brand.name,
            imageUrl: item.brand.image_url,
            slug: item.brand.slug
          } : null,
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
            createdAt: v.created_at,
            updatedAt: v.updated_at,
            discountedPrice: v.discounted_price,
            activePromotionName: v.active_promotion_name,
          })) : [],
          images: item.images || [],
          createdAt: item.created_at,
          updatedAt: item.updated_at,
          averageRating: item.average_rating ? Number(item.average_rating) : 0,
          reviewsCount: item.reviews_count ? Number(item.reviews_count) : 0,
        }));
      },
    }),
    getProductsPaginated: builder.query<{ products: Product[]; meta?: Record<string, unknown> }, { 
      catalogId?: number; 
      size?: string; 
      color?: string; 
      minPrice?: number; 
      maxPrice?: number;
      categoryId?: number | string;
      brandId?: number | string;
      sort?: string;
      name?: string;
      hasPromotion?: boolean;
      page?: number;
      limit?: number;
    } | void>({
      query: (params) => {
        let url = '/products';
        if (params) {
          const queryParams = new URLSearchParams();
          if (params.catalogId) queryParams.append('catalog_id', params.catalogId.toString());
          if (params.categoryId) queryParams.append('category_id', params.categoryId.toString());
          if (params.brandId) queryParams.append('brand_id', params.brandId.toString());
          if (params.size) queryParams.append('size', params.size);
          if (params.color) queryParams.append('color', params.color);
          if (params.minPrice) queryParams.append('min_price', params.minPrice.toString());
          if (params.maxPrice) queryParams.append('max_price', params.maxPrice.toString());
          if (params.sort) queryParams.append('sort', params.sort);
          if (params.name) queryParams.append('name', params.name);
          if (params.hasPromotion !== undefined) queryParams.append('hasPromotion', params.hasPromotion.toString());
          if (params.page !== undefined) queryParams.append('page', params.page.toString());
          if (params.limit !== undefined) queryParams.append('limit', params.limit.toString());
          
          const queryString = queryParams.toString();
          if (queryString) {
            url += `?${queryString}`;
          }
        }
        return url;
      },
      providesTags: ['Product'],
      transformResponse: (response: ApiResponseWrapper<ProductApiResponse> | ProductApiResponse[]) => {
        let items: ProductApiResponse[] = [];
        let meta: Record<string, unknown> | undefined = undefined;
        
        if (Array.isArray(response)) {
          items = response;
        } else if (response?.data) {
          if (Array.isArray(response.data)) {
            items = response.data;
          } else if ('data' in response.data && Array.isArray(response.data.data)) {
            items = response.data.data;
            meta = (response.data as PaginatedData<ProductApiResponse>).meta;
          } else if ('meta' in response) {
            meta = (response as { meta?: Record<string, unknown> }).meta;
          }
        }

        if (items.length === 0) {
          return { products: [] as Product[], meta };
        }

        const products = items.map((item: ProductApiResponse) => ({
          id: item.id,
          catalogId: item.catalog_id,
          categoryId: item.category_id,
          brandId: item.brand_id,
          brand: item.brand ? {
            id: item.brand.id,
            name: item.brand.name,
            imageUrl: item.brand.image_url,
            slug: item.brand.slug
          } : null,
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
            createdAt: v.created_at,
            updatedAt: v.updated_at,
            discountedPrice: v.discounted_price,
            activePromotionName: v.active_promotion_name,
          })) : [],
          images: item.images || [],
          createdAt: item.created_at,
          updatedAt: item.updated_at,
          averageRating: item.average_rating ? Number(item.average_rating) : 0,
          reviewsCount: item.reviews_count ? Number(item.reviews_count) : 0,
        }));
        
        return { products, meta };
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
    uploadProductImage: builder.mutation<unknown, { id: number; file: File; color?: string | null }>({
      query: ({ id, file, color }) => {
        const formData = new FormData();
        formData.append('file', file);
        if (color) formData.append('color', color);
        return {
          url: `/admin/products/${id}/images`,
          method: 'POST',
          body: formData,
        };
      },
      invalidatesTags: ['Product'],
    }),
    deleteProductImage: builder.mutation<unknown, { productId: number; imageId: number }>({
      query: ({ productId, imageId }) => ({
        url: `/admin/products/${productId}/images/${imageId}`,
        method: 'DELETE',
      }),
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
  useGetProductsPaginatedQuery, 
  useCreateProductMutation, 
  useUploadProductImageMutation, 
  useDeleteProductImageMutation,
  useUpdateProductMutation, 
  useDeleteProductMutation,
  useLazyGetNextProductCodeQuery
} = productApi;
