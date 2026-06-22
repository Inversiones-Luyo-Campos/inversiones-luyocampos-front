import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from './pages/auth/ui/LoginPage';
import { RegisterPage } from './pages/auth/ui/RegisterPage';
import { VerifyCodePage } from './pages/auth/ui/VerifyCodePage';
import { HomePage } from './pages/home/ui/HomePage';
import { FashionPage } from './pages/FashionPage';
import { ArrivalsPage } from './pages/ArrivalsPage';
import { ProfilePage } from './pages/profile/ui/ProfilePage';
import { ProductDetailPage } from '@/pages/product-detail/ui/ProductDetailPage';
import { AdminCreateProductPage } from './pages/admin/ui/AdminCreateProductPage';
import { Provider } from 'react-redux';
import { store } from './app/store';
import './App.css';
import type { ReactNode } from 'react';

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const token = sessionStorage.getItem('access_token');
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/auth/verify" element={<VerifyCodePage />} />
          <Route path="/" element={<HomePage />} />
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            } 
          />
          <Route path="/moda-y-textil" element={<FashionPage />} />
          <Route path="/novedades-e-importaciones" element={<ArrivalsPage />} />
          <Route path="/producto/:id" element={<ProductDetailPage />} />
          <Route 
            path="/admin/productos/nuevo" 
            element={
              <ProtectedRoute>
                <AdminCreateProductPage />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;