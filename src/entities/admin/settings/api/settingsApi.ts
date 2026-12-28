import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../../../../shared/api/baseApi';

export type SettingItem = {
  value: string;
  updatedAt: string;
};

export type SettingsMap = Record<string, SettingItem>;
export type UpdateSettingsPayload = Record<string, string>;

export const settingsApi = createApi({
  reducerPath: 'settingsApi',
  baseQuery,
  tagTypes: ['Settings'],
  endpoints: (builder) => ({
    getSettings: builder.query<SettingsMap, void>({
      query: () => '/settings',
      providesTags: ['Settings'],
      transformResponse: (response: { data?: SettingsMap } | SettingsMap): SettingsMap => {
        if ('data' in response && response.data && typeof response.data === 'object' && !('value' in response.data)) {
          return response.data as SettingsMap;
        }
        return (response as SettingsMap) || {};
      }
    }),
    updateSettings: builder.mutation<void, UpdateSettingsPayload>({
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
