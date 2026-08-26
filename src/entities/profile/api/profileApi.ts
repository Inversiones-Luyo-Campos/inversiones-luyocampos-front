import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../../../shared/api/baseApi';
import type { ProfileResponse, UpdateProfileRequest, UpdatePasswordRequest, ApiResponse, Address, AddressRequest } from '../model/profile.types';

export const profileApi = createApi({
  reducerPath: 'profileApi',
  baseQuery,
  tagTypes: ['Profile', 'Addresses'],
  endpoints: (builder) => ({
    getProfile: builder.query<ProfileResponse, void>({
      query: () => '/profile',
      transformResponse: (response: ApiResponse<ProfileResponse>) => response.data,
      providesTags: ['Profile'],
    }),
    updateProfile: builder.mutation<void, UpdateProfileRequest>({
      query: (payload) => ({
        url: '/profile',
        method: 'PUT',
        body: payload,
      }),
      invalidatesTags: ['Profile'],
    }),
    updatePassword: builder.mutation<void, UpdatePasswordRequest>({
      query: (payload) => ({
        url: '/profile/password',
        method: 'PUT',
        body: payload,
      }),
    }),
    getAddresses: builder.query<Address[], void>({
      query: () => '/profile/addresses',
      transformResponse: (response: ApiResponse<Address[]>) => response.data,
      providesTags: ['Addresses'],
    }),
    createAddress: builder.mutation<void, AddressRequest>({
      query: (payload) => ({
        url: '/profile/addresses',
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: ['Addresses'],
    }),
    updateAddress: builder.mutation<void, { id: number; payload: Partial<AddressRequest> }>({
      query: ({ id, payload }) => ({
        url: `/profile/addresses/${id}`,
        method: 'PUT',
        body: payload,
      }),
      invalidatesTags: ['Addresses'],
    }),
    deleteAddress: builder.mutation<void, number>({
      query: (id) => ({
        url: `/profile/addresses/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Addresses'],
    }),
  }),
});

export const { 
  useGetProfileQuery, 
  useUpdateProfileMutation, 
  useUpdatePasswordMutation,
  useGetAddressesQuery,
  useCreateAddressMutation,
  useUpdateAddressMutation,
  useDeleteAddressMutation
} = profileApi;
