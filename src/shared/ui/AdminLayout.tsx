import type { ReactNode } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useGetProfileQuery } from '@/entities/profile/api/profileApi';

interface AdminLayoutProps {
  children: ReactNode;
}

export const AdminLayout = ({ children }: AdminLayoutProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { data: profile } = useGetProfileQuery();

  const displayName = profile
    ? (profile.fullName || `${profile.firstName || ''} ${profile.lastName || ''}`.trim() || profile.email).toUpperCase()
    : 'CARGANDO...';

  const handleLogout = () => {
    sessionStorage.removeItem('access_token');
    sessionStorage.removeItem('user_role');
    sessionStorage.removeItem('refresh_token');
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <div className="bg-background text-on-surface font-body antialiased min-h-screen">
      {/* Top Navigation Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-8 h-20 w-full bg-white dark:bg-zinc-950 border-b-0 shadow-sm">
        <div className="flex items-center gap-4">
          <h1 className="font-headline text-2xl font-bold text-black tracking-widest uppercase">
            ADMINISTRACIÓN - LUYO CAMPOS
          </h1>
        </div>
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-surface-container-highest flex items-center justify-center">
              <span className="material-symbols-outlined text-primary">account_circle</span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline font-bold text-sm tracking-tight uppercase">{displayName}</span>
              <button onClick={handleLogout} className="text-[10px] font-label text-outline flex items-center gap-1 hover:text-primary transition-colors uppercase text-left">
                CERRAR SESIÓN 
                <span className="material-symbols-outlined text-xs">logout</span>
              </button>
            </div>
          </div>
          <div className="flex gap-4">
            <span className="material-symbols-outlined text-primary cursor-pointer">notifications</span>
            <span className="material-symbols-outlined text-primary cursor-pointer">settings</span>
          </div>
        </div>
      </header>

      {/* Side Navigation Bar */}
      <aside className="fixed left-0 top-0 h-full flex flex-col py-8 bg-black w-64 z-40 pt-28">
        <nav className="flex-grow">
          <ul className="space-y-1">
            <li>
              <Link to="/admin/dashboard" className={`flex items-center gap-4 px-6 py-4 transition-all duration-150 font-headline font-medium text-sm ${isActive('/admin/dashboard') ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'}`}>
                <span className="material-symbols-outlined">grid_view</span>
                DASHBOARD
              </Link>
            </li>
            <li>
              <Link to="/admin/pedidos" className={`flex items-center gap-4 px-6 py-4 transition-all duration-150 font-headline font-medium text-sm ${isActive('/admin/pedidos') ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'}`}>
                <span className="material-symbols-outlined">shopping_cart</span>
                PEDIDOS
              </Link>
            </li>
            <li>
              <Link to="/admin/devoluciones" className={`flex items-center gap-4 px-6 py-4 transition-all duration-150 font-headline font-medium text-sm ${isActive('/admin/devoluciones') ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'}`}>
                <span className="material-symbols-outlined">assignment_return</span>
                DEVOLUCIONES
              </Link>
            </li>
            <li>
              <Link to="/admin/productos" className={`flex items-center gap-4 px-6 py-4 transition-all duration-150 font-headline font-medium text-sm ${isActive('/admin/productos') ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'}`}>
                <span className="material-symbols-outlined">inventory_2</span>
                INVENTARIO / STOCK
              </Link>
            </li>
            <li>
              <Link to="/admin/resenas" className={`flex items-center gap-4 px-6 py-4 transition-all duration-150 font-headline font-medium text-sm ${isActive('/admin/resenas') ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'}`}>
                <span className="material-symbols-outlined">reviews</span>
                RESEÑAS
              </Link>
            </li>
            <li>
              <Link to="/admin/clientes" className={`flex items-center gap-4 px-6 py-4 transition-all duration-150 font-headline font-medium text-sm ${isActive('/admin/clientes') ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'}`}>
                <span className="material-symbols-outlined">group</span>
                CLIENTES
              </Link>
            </li>
            <li>
              <Link to="/admin/reportes" className={`flex items-center gap-4 px-6 py-4 transition-all duration-150 font-headline font-medium text-sm ${isActive('/admin/reportes') ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'}`}>
                <span className="material-symbols-outlined">monitoring</span>
                REPORTES
              </Link>
            </li>
            <li>
              <Link to="/admin/auditoria" className={`flex items-center gap-4 px-6 py-4 transition-all duration-150 font-headline font-medium text-sm ${isActive('/admin/auditoria') ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'}`}>
                <span className="material-symbols-outlined">admin_panel_settings</span>
                AUDITORÍA
              </Link>
            </li>
            <li>
              <Link to="/admin/promociones" className={`flex items-center gap-4 px-6 py-4 transition-all duration-150 font-headline font-medium text-sm ${isActive('/admin/promociones') ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'}`}>
                <span className="material-symbols-outlined">local_offer</span>
                PROMOCIONES
              </Link>
            </li>
            <li>
              <Link to="/admin/cupones" className={`flex items-center gap-4 px-6 py-4 transition-all duration-150 font-headline font-medium text-sm ${isActive('/admin/cupones') ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'}`}>
                <span className="material-symbols-outlined">loyalty</span>
                CUPONES
              </Link>
            </li>
          </ul>
        </nav>
        <div className="px-6 mt-auto">
          <div className="bg-zinc-900 p-4 border border-zinc-800">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-[10px] font-label text-zinc-100 uppercase tracking-widest">SYSTEM STATUS</span>
            </div>
            <div className="text-[10px] font-label text-zinc-500">V2.4.0 ONLINE</div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="ml-64 pt-28 px-12 pb-20">
        {children}
      </main>
    </div>
  );
};
