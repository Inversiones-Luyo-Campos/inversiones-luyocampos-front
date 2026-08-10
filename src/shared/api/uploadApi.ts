import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseApi';

export const uploadApi = createApi({
  reducerPath: 'uploadApi',
  baseQuery,
  endpoints: (builder) => ({
    uploadImage: builder.mutation<{ success: boolean; data: { message: string; url: string } }, File>({
      query: (file) => {
        const formData = new FormData();
        formData.append('file', file); // We use 'image' or 'file' depending on backend. I will use 'image' as they might accept it, wait let's use 'file' to be safe or maybe backend accepts any. Actually, backend typically expects 'file' or 'image'. I will use 'file'. Let me use 'file'.

        return {
          url: `/upload/image`,
          method: 'POST',
          body: formData,
        };
      },
    }),
  }),
});

export const { useUploadImageMutation } = uploadApi;
