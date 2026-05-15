import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../../../shared/api/baseApi';
import type { RegisterPayload, ValidateCodePayload, LoginPayload, AuthResponse, GenerateCodePayload } from '../model/types';

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery,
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
        url: '/codes/validate',
        method: 'POST',
        body: payload,
      }),
    }),
    generateCode: builder.mutation<void, GenerateCodePayload>({
      query: (payload) => ({
        url: '/codes/generate',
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

export const { 
  useRegisterUserMutation, 
  useVerifyAccountMutation, 
  useGenerateCodeMutation, 
  useLoginUserMutation 
} = authApi;
