import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  token: string | null;
  role: string | null;
  sessionExpired: boolean;
}

const loadInitialState = (): AuthState => {
  const token = sessionStorage.getItem('access_token');
  const role = sessionStorage.getItem('user_role');
  
  if (token) {
    return { token, role, sessionExpired: false };
  }
  return { token: null, role: null, sessionExpired: false };
};

const initialState: AuthState = loadInitialState();

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ token: string; refreshToken?: string; role: string }>
    ) => {
      const { token, refreshToken, role } = action.payload;
      state.token = token;
      state.role = role;
      sessionStorage.setItem('access_token', token);
      sessionStorage.setItem('user_role', role);
      if (refreshToken) {
        sessionStorage.setItem('refresh_token', refreshToken);
      }
    },
    logout: (state) => {
      state.token = null;
      state.role = null;
      sessionStorage.removeItem('access_token');
      sessionStorage.removeItem('refresh_token');
      sessionStorage.removeItem('user_role');
    },
    setSessionExpired: (state, action: PayloadAction<boolean>) => {
      state.sessionExpired = action.payload;
    }
  },
});

export const { setCredentials, logout, setSessionExpired } = authSlice.actions;

export default authSlice.reducer;
