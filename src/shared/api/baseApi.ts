import { fetchBaseQuery, BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import { logout, setSessionExpired } from '../../features/auth/model/authSlice';

const baseQueryFn = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL,
  prepareHeaders: (headers) => {
    const token = sessionStorage.getItem('access_token');
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

export const baseQuery: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await baseQueryFn(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    // Intentar refrescar token
    const refreshToken = sessionStorage.getItem('refresh_token');
    if (refreshToken) {
      const refreshResult = await baseQueryFn(
        {
          url: '/auth/refresh', // TODO: Asegurar que este es el endpoint en el backend
          method: 'POST',
          body: { refresh_token: refreshToken },
        },
        api,
        extraOptions
      );

      if (refreshResult.data) {
        // We assume response format is either { access_token } or { data: { access_token } }
        const resultData = refreshResult.data as { access_token?: string, refresh_token?: string, data?: { access_token?: string, refresh_token?: string } };
        const accessToken = resultData.access_token || resultData.data?.access_token;
        const newRefreshToken = resultData.refresh_token || resultData.data?.refresh_token;
        
        if (accessToken) {
          sessionStorage.setItem('access_token', accessToken);
          if (newRefreshToken) {
            sessionStorage.setItem('refresh_token', newRefreshToken);
          }
          // Reintentar la consulta original
          result = await baseQueryFn(args, api, extraOptions);
        } else {
          api.dispatch(logout());
          api.dispatch(setSessionExpired(true));
        }
      } else {
        api.dispatch(logout());
        api.dispatch(setSessionExpired(true));
      }
    } else {
      api.dispatch(logout());
      api.dispatch(setSessionExpired(true));
    }
  }

  return result;
};
