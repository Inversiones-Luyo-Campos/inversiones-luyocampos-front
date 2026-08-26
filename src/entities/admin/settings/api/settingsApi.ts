import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../../../../shared/api/baseApi';

export type SettingsMap = Record<string, string>;

export const settingsApi = createApi({
  reducerPath: 'settingsApi',
  baseQuery,
  tagTypes: ['Settings'],
  endpoints: (builder) => ({
    getSettings: builder.query<SettingsMap, void>({
      query: () => '/settings',
      providesTags: ['Settings'],
      transformResponse: (response: { data?: SettingsMap } | SettingsMap) => {
        if ('data' in response && response.data && typeof response.data === 'object') return response.data;
        return (response as SettingsMap) || {};
      }
    }),
    updateSettings: builder.mutation<void, SettingsMap>({
      query: (payload) => ({
        url: '/admin/settings',
        method: 'PUT',
        body: payload,
      }),
      invalidatesTags: ['Settings'],
    }),
  }),
});

export const {
  useGetSettingsQuery,
  useUpdateSettingsMutation,
} = settingsApi;
