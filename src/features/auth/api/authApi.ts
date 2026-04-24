import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { RegisterPayload, ValidateCodePayload, LoginPayload, AuthResponse } from '../model/types';

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: import.meta.env.VITE_API_URL 
  }),
  endpoints: (builder) => ({
    registerUser: builder.mutation<void, RegisterPayload>({
      query: (payload) => ({
        url: '/auth/register',
        method: 'POST',
        body: payload,
      }),
    }),
    verifyAccount: builder.mutation<void, ValidateCodePayload>({
      query: (payload) => ({
        url: '/auth/activate',
        method: 'POST',
        body: payload,
      }),
    }),
    loginUser: builder.mutation<AuthResponse, LoginPayload>({
      query: (payload) => ({
        url: '/auth/login',
        method: 'POST',
        body: payload,
      }),
    }),
  }),
});

export const { useRegisterUserMutation, useVerifyAccountMutation, useLoginUserMutation } = authApi;
