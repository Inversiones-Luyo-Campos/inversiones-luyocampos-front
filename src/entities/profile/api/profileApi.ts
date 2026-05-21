import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../../../shared/api/baseApi';
import type { ProfileResponse, UpdateProfileRequest, UpdatePasswordRequest, ApiResponse } from '../model/profile.types';

export const profileApi = createApi({
  reducerPath: 'profileApi',
  baseQuery,
  tagTypes: ['Profile'],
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
  }),
});

export const { 
  useGetProfileQuery, 
  useUpdateProfileMutation, 
  useUpdatePasswordMutation 
} = profileApi;
