import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '@/shared/api/baseApi';
import type { Review, ReviewApiResponse, CreateReviewPayload, UpdateReviewPayload } from '../model/types';

interface PaginatedData<T> {
  data: T[];
  meta?: Record<string, unknown>;
}

interface ApiResponseWrapper<T> {
  success?: boolean;
  data?: T[] | PaginatedData<T>;
}

export const reviewApi = createApi({
  reducerPath: 'reviewApi',
  baseQuery,
  tagTypes: ['Review', 'Product'],
  endpoints: (builder) => ({
    getProductReviews: builder.query<Review[], { productId: number; page?: number; limit?: number }>({
      query: ({ productId, page = 1, limit = 10 }) => `/products/${productId}/reviews?page=${page}&limit=${limit}`,
      providesTags: ['Review'],
      transformResponse: (response: ApiResponseWrapper<ReviewApiResponse> | ReviewApiResponse[]) => {
        let items: ReviewApiResponse[] = [];
        
        if (Array.isArray(response)) {
          items = response;
        } else if (response?.data) {
          if (Array.isArray(response.data)) {
            items = response.data;
          } else if ('data' in response.data && Array.isArray(response.data.data)) {
            items = response.data.data;
          }
        }

        return items.map(item => ({
          id: item.id,
          productId: item.productId,
          customerId: item.customerId,
          customerName: item.customerName,
          rating: item.rating,
          comment: item.comment,
          createdAt: item.createdAt,
          updatedAt: item.updatedAt,
          product: item.product,
          customer: item.customer
        }));
      },
    }),
    createReview: builder.mutation<Review, CreateReviewPayload>({
      query: (body) => ({
        url: `/customer/products/${body.productId}/reviews`,
        method: 'POST',
        body: { rating: body.rating, comment: body.comment },
      }),
      invalidatesTags: ['Review', 'Product'],
    }),
    updateReview: builder.mutation<Review, { reviewId: number; data: UpdateReviewPayload }>({
      query: ({ reviewId, data }) => ({
        url: `/customer/reviews/${reviewId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Review', 'Product'],
    }),
    deleteReview: builder.mutation<unknown, number>({
      query: (reviewId) => ({
        url: `/customer/reviews/${reviewId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Review', 'Product'],
    }),
    // Admin
    getAllAdminReviews: builder.query<Review[], { productId?: number; sort?: string } | void>({
      query: (params) => {
        let url = `/admin/reviews`;
        const queryParams = new URLSearchParams();
        if (params?.productId) queryParams.append('productId', params.productId.toString());
        if (params?.sort) queryParams.append('sort', params.sort);
        
        const qs = queryParams.toString();
        if (qs) {
          url += `?${qs}`;
        }
        return url;
      },
      providesTags: ['Review'],
      transformResponse: (response: ApiResponseWrapper<ReviewApiResponse> | ReviewApiResponse[]) => {
        let items: ReviewApiResponse[] = [];
        
        if (Array.isArray(response)) {
          items = response;
        } else if (response?.data) {
          if (Array.isArray(response.data)) {
            items = response.data;
          } else if ('data' in response.data && Array.isArray(response.data.data)) {
            items = response.data.data;
          }
        }

        return items.map(item => ({
          id: item.id,
          productId: item.productId,
          customerId: item.customerId,
          customerName: item.customerName,
          rating: item.rating,
          comment: item.comment,
          createdAt: item.createdAt,
          updatedAt: item.updatedAt,
          product: item.product,
          customer: item.customer
        }));
      },
    }),
    deleteAdminReview: builder.mutation<unknown, number>({
      query: (reviewId) => ({
        url: `/admin/reviews/${reviewId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Review', 'Product'],
    }),
  }),
});

export const {
  useGetProductReviewsQuery,
  useCreateReviewMutation,
  useUpdateReviewMutation,
  useDeleteReviewMutation,
  useGetAllAdminReviewsQuery,
  useDeleteAdminReviewMutation
} = reviewApi;
