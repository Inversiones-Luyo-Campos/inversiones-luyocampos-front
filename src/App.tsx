import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SessionExpiredModal } from './features/auth/ui/SessionExpiredModal';
import { LoginPage } from './pages/auth/ui/LoginPage';
import { RegisterPage } from './pages/auth/ui/RegisterPage';
import { VerifyCodePage } from './pages/auth/ui/VerifyCodePage';
import { ForgotPasswordPage } from './pages/auth/ui/ForgotPasswordPage';
import { GoogleCallbackPage } from './pages/auth/ui/GoogleCallbackPage';
import { HomePage } from './pages/home/ui/HomePage';
import { SearchPage } from './pages/SearchPage';
import { FashionPage } from './pages/FashionPage';
import { ArrivalsPage } from './pages/ArrivalsPage';
import { OffersPage } from './pages/OffersPage';
import { ProfilePage } from './pages/profile/ui/ProfilePage';
import { MyOrdersPage } from './pages/profile/ui/MyOrdersPage';
import { MyOrderDetailPage } from './pages/profile/ui/MyOrderDetailPage';
import { MyReturnsPage } from './pages/profile/ui/MyReturnsPage';
import { ProductDetailPage } from '@/pages/product-detail/ui/ProductDetailPage';
import { AdminCreateProductPage } from './pages/admin/ui/AdminCreateProductPage';
import { AdminProductsPage } from './pages/admin/ui/AdminProductsPage';
import { AdminEditProductPage } from './pages/admin/ui/AdminEditProductPage';
import { AdminOrdersPage } from './pages/admin/ui/AdminOrdersPage';
import { AdminOrderDetailPage } from './pages/admin/ui/AdminOrderDetailPage';
import { AdminDashboardPage } from './pages/admin/ui/AdminDashboardPage';
import { AdminCustomersPage } from './pages/admin/ui/AdminCustomersPage';
import { AdminMessagesPage } from './pages/admin/ui/AdminMessagesPage';
import { AdminReportsPage } from './pages/admin/ui/AdminReportsPage';
import { AdminAuditLogsPage } from './pages/admin/ui/AdminAuditLogsPage';
import { AdminPromotionsPage } from './pages/admin/ui/AdminPromotionsPage';
import { AdminCouponsPage } from './pages/admin/ui/AdminCouponsPage';
import { AdminSettingsPage } from './pages/admin/ui/AdminSettingsPage';
import { AdminReviewsPage } from './pages/admin/ui/AdminReviewsPage';
import { AdminTicketsPage } from './pages/admin/ui/AdminTicketsPage';
import { AdminComplaintsPage } from './pages/admin/ui/AdminComplaintsPage';
import { AdminComplaintDetailPage } from './pages/admin/ui/AdminComplaintDetailPage';
import { ShippingPolicyPage } from './pages/support/ui/ShippingPolicyPage';
import { FaqPage } from './pages/support/ui/FaqPage';
import { ContactPage } from './pages/support/ui/ContactPage';
import { TermsPage } from './pages/support/ui/TermsPage';
import { PrivacyPage } from './pages/support/ui/PrivacyPage';
import { ComplaintsBookPage } from './pages/support/ui/ComplaintsBookPage';
import { AboutPage } from './pages/about/ui/AboutPage';
import { CartPage } from './pages/cart/ui/CartPage';
import { CheckoutPage } from './pages/checkout/ui/CheckoutPage';
import { CheckoutSuccessPage } from './pages/checkout/ui/CheckoutSuccessPage';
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
          <Route path="/auth/google/callback" element={<GoogleCallbackPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/" element={<HomePage />} />
          <Route 
            path="/carrito" 
            element={
              <ProtectedRoute>
                <CartPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/checkout" 
            element={
              <ProtectedRoute>
                <CheckoutPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/compra-exitosa" 
            element={
              <ProtectedRoute>
                <CheckoutSuccessPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/profile/orders" 
            element={
              <ProtectedRoute>
                <MyOrdersPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/profile/orders/:id" 
            element={
              <ProtectedRoute>
                <MyOrderDetailPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/profile/devoluciones" 
            element={
              <ProtectedRoute>
                <MyReturnsPage />
              </ProtectedRoute>
            } 
          />
          <Route path="/nosotros" element={<AboutPage />} />

          <Route path="/buscar" element={<SearchPage />} />
          <Route path="/moda-y-textil" element={<FashionPage />} />
          <Route path="/novedades-e-importaciones" element={<ArrivalsPage />} />
          <Route path="/ofertas" element={<OffersPage />} />
          <Route path="/producto/:id" element={<ProductDetailPage />} />
          <Route path="/envios-y-devoluciones" element={<ShippingPolicyPage />} />
          <Route path="/preguntas-frecuentes" element={<FaqPage />} />
          <Route path="/contacto" element={<ContactPage />} />
          <Route path="/terminos-y-condiciones" element={<TermsPage />} />
          <Route path="/privacidad" element={<PrivacyPage />} />
          <Route path="/libro-de-reclamaciones" element={<ComplaintsBookPage />} />
          <Route path="/:slug" element={<FashionPage />} />
          <Route 
            path="/admin/productos" 
            element={
              <ProtectedRoute>
                <AdminProductsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/productos/nuevo" 
            element={
              <ProtectedRoute>
                <AdminCreateProductPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/productos/editar/:id" 
            element={
              <ProtectedRoute>
                <AdminEditProductPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/pedidos" 
            element={
              <ProtectedRoute>
                <AdminOrdersPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/pedidos/:id" 
            element={
              <ProtectedRoute>
                <AdminOrderDetailPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/devoluciones" 
            element={
              <ProtectedRoute>
                <AdminTicketsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/dashboard"  
            element={
              <ProtectedRoute>
                <AdminDashboardPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/clientes" 
            element={
              <ProtectedRoute>
                <AdminCustomersPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/mensajes" 
            element={
              <ProtectedRoute>
                <AdminMessagesPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/reportes" 
            element={
              <ProtectedRoute>
                <AdminReportsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/auditoria" 
            element={
              <ProtectedRoute>
                <AdminAuditLogsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/promociones" 
            element={
              <ProtectedRoute>
                <AdminPromotionsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/configuracion" 
            element={
              <ProtectedRoute>
                <AdminSettingsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/cupones" 
            element={
              <ProtectedRoute>
                <AdminCouponsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/resenas" 
            element={
              <ProtectedRoute>
                <AdminReviewsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/reclamos" 
            element={
              <ProtectedRoute>
                <AdminComplaintsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/reclamos/:id" 
            element={
              <ProtectedRoute>
                <AdminComplaintDetailPage />
              </ProtectedRoute>
            } 
          />
        </Routes>
        <SessionExpiredModal />
      </BrowserRouter>
    </Provider>
  );
}

export default App;