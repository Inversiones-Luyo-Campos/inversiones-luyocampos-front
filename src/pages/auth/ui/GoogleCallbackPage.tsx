import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setCredentials } from '../../../features/auth/model/authSlice';

export const GoogleCallbackPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const token = searchParams.get('token');
    const refreshToken = searchParams.get('refreshToken');
    const role = searchParams.get('role') || 'CUSTOMER'; // Default to CUSTOMER if not provided

    if (token) {
      // Save tokens to Redux and SessionStorage
      dispatch(setCredentials({ token, role }));
      
      if (refreshToken) {
        sessionStorage.setItem('refresh_token', refreshToken);
      }

      // Clean URL and redirect to home
      navigate('/', { replace: true });
    } else {
      // If no token is present, something went wrong, send to login
      navigate('/login', { replace: true, state: { message: 'Error al iniciar sesión con Google.' } });
    }
  }, [searchParams, navigate, dispatch]);

  return (
    <div className="flex h-screen w-full items-center justify-center bg-white">
      <div className="text-center">
        <h2 className="text-2xl font-bold font-serif mb-4">Autenticando...</h2>
        <div className="w-10 h-10 border-4 border-black border-t-transparent rounded-full animate-spin mx-auto"></div>
        <p className="text-gray-500 mt-4">Por favor espera un momento.</p>
      </div>
    </div>
  );
};
