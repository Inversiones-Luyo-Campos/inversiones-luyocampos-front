import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LoginPage } from './pages/auth/ui/LoginPage';
import { RegisterPage } from './pages/auth/ui/RegisterPage';
import { VerifyCodePage } from './pages/auth/ui/VerifyCodePage';
import { HomePage } from './pages/home/ui/HomePage';
import { ModaTextilPage } from './pages/ModaTextilPage';
import { NovedadesPage } from './pages/NovedadesPage';
import { Provider } from 'react-redux';
import { store } from './app/store';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          {/* Rutas de Autenticación */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/auth/verify" element={<VerifyCodePage />} />

          {/* Ruta Principal - Landing Page */}
          <Route path="/" element={<HomePage />} />
          
          {/* Catálogos */}
          <Route path="/moda-y-textil" element={<ModaTextilPage />} />
          <Route path="/novedades-e-importaciones" element={<NovedadesPage />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;