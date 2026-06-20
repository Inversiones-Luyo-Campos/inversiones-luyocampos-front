import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { jwtDecode } from 'jwt-decode';

interface AuthState {
  token: string | null;
  role: string | null;
}

// Inicializar el estado desde el sessionStorage si existe
const loadInitialState = (): AuthState => {
  const token = sessionStorage.getItem('access_token');
  if (token) {
    try {
      const decoded = jwtDecode<{ role?: string }>(token);
      return {
        token,
        role: decoded.role || null,
      };
    } catch {
      sessionStorage.removeItem('access_token');
      return { token: null, role: null };
    }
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
      action: PayloadAction<{ token: string }>
    ) => {
      const { token } = action.payload;
      state.token = token;
      sessionStorage.setItem('access_token', token);
      
      try {
        const decoded = jwtDecode<{ role?: string }>(token);
        state.role = decoded.role || null;
      } catch {
        state.role = null;
      }
    },
    logout: (state) => {
      state.token = null;
      state.role = null;
      sessionStorage.removeItem('access_token');
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;

export default authSlice.reducer;
