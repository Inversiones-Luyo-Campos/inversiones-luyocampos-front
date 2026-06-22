import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  token: string | null;
  role: string | null;
}

const loadInitialState = (): AuthState => {
  const token = sessionStorage.getItem('access_token');
  const role = sessionStorage.getItem('user_role');
  
  if (token) {
    return { token, role };
  }
  return { token: null, role: null };
};

const initialState: AuthState = loadInitialState();

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ token: string; role: string }>
    ) => {
      const { token, role } = action.payload;
      state.token = token;
      state.role = role;
      sessionStorage.setItem('access_token', token);
      sessionStorage.setItem('user_role', role);
    },
    logout: (state) => {
      state.token = null;
      state.role = null;
      sessionStorage.removeItem('access_token');
      sessionStorage.removeItem('user_role');
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;

export default authSlice.reducer;
