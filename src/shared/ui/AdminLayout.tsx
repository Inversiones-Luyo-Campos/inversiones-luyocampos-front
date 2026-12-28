import type { ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  useGetNotificationsQuery, 
  useMarkAsReadMutation, 
  useMarkAllAsReadMutation,
  type AdminNotification,
} from '../../entities/admin/notifications/api/notificationsApi';
import { useState, useRef, useEffect } from 'react';
import { useGetProfileQuery } from '@/entities/profile/api/profileApi';

interface AdminLayoutProps {
  children: ReactNode;
  title?: string;
}

export const AdminLayout = ({ children }: AdminLayoutProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);

  const { data: profile } = useGetProfileQuery();
  const displayName = profile
    ? (profile.fullName || `${profile.firstName || ''} ${profile.lastName || ''}`.trim() || profile.email).toUpperCase()
    : 'CARGANDO...';

  const { data: notifications, refetch } = useGetNotificationsQuery();
  const [markAsRead] = useMarkAsReadMutation();
  const [markAllAsRead] = useMarkAllAsReadMutation();

  const safeNotifications = Array.isArray(notifications) ? notifications : [];
  const unreadCount = safeNotifications.filter(n => !n.is_read).length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getNotificationLink = (n: AdminNotification) => {
    const match = n.message.match(/#([a-zA-Z0-9-]+)/);
    const id = match ? match[1] : null;
    
    const typeStr = n.type.toUpperCase();
    const msgLower = n.message.toLowerCase();

    if (typeStr.includes('ORDER') || msgLower.includes('pedido')) {
      return id ? `/admin/pedidos/${id}` : '/admin/pedidos';
    }
    if (typeStr.includes('COMPLAINT') || msgLower.includes('reclamo')) {
      return id ? `/admin/reclamos/${id}` : '/admin/reclamos';
    }
    if (typeStr.includes('TICKET') || typeStr.includes('RETURN') || msgLower.includes('devoluci')) {
      return '/admin/devoluciones';
    }
    
    return null;
  };

  const handleNotificationClick = async (n: AdminNotification) => {
    if (!n.is_read) {
      await markAsRead(n.id);
      refetch();
    }
    const link = getNotificationLink(n);
    if (link) {
      navigate(link);
      setIsNotificationsOpen(false);
    }
  };

  const handleMarkAsReadClick = async (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    await markAsRead(id);
    refetch();
  };

  const handleMarkAllRead = async () => {
    await markAllAsRead();
    refetch();
    setIsNotificationsOpen(false);
  };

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
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-4 md:px-8 h-20 w-full bg-white dark:bg-zinc-950 border-b-0 shadow-sm">
        <div className="flex items-center gap-4">
          <button 
            className="md:hidden text-primary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
          <h1 className="font-headline text-lg md:text-2xl font-bold text-black tracking-widest uppercase hidden md:block">
            ADMINISTRACIÓN - LUYO CAMPOS
          </h1>
          <h1 className="font-headline text-xl font-bold text-black tracking-widest uppercase md:hidden">
            ADMIN
          </h1>
        </div>
        <div className="flex items-center gap-4 md:gap-8">
          <div className="flex items-center gap-3">
            <div className="hidden md:flex w-10 h-10 bg-surface-container-highest items-center justify-center">
              <span className="material-symbols-outlined text-primary">account_circle</span>
            </div>
            <div className="hidden md:flex flex-col">
              <span className="font-headline font-bold text-sm tracking-tight uppercase">{displayName}</span>
              <button onClick={handleLogout} className="text-[10px] font-label text-outline flex items-center gap-1 hover:text-primary transition-colors uppercase text-left">
                CERRAR SESIÓN 
                <span className="material-symbols-outlined text-xs">logout</span>
              </button>
            </div>
          </div>
          <div className="flex gap-2 md:gap-4 items-center">
            <div className="relative" ref={notificationRef}>
              <button 
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className="relative flex items-center justify-center p-2 rounded-full hover:bg-surface-container-highest transition-colors"
              >
                <span className="material-symbols-outlined text-primary">notifications</span>
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-error rounded-full ring-2 ring-white"></span>
                )}
              </button>

              {isNotificationsOpen && (
                <div className="fixed top-20 left-4 right-4 md:absolute md:top-auto md:left-auto md:right-0 mt-2 w-auto md:w-80 max-w-sm bg-white dark:bg-zinc-900 border border-outline-variant/20 shadow-lg rounded-lg overflow-hidden z-50 origin-top-right">
                  <div className="p-4 border-b border-outline-variant/20 flex justify-between items-center">
                    <h3 className="font-bold text-sm text-primary">Notificaciones</h3>
                    <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-medium">
                      {unreadCount} nuevas
                    </span>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {safeNotifications.length === 0 ? (
                      <p className="p-4 text-center text-sm text-secondary">No hay notificaciones</p>
                    ) : (
                      safeNotifications.map(n => {
                        const link = getNotificationLink(n);
                        return (
                          <div 
                            key={n.id} 
                            className={`p-4 border-b border-outline-variant/10 transition-colors ${n.is_read ? 'opacity-60' : 'bg-primary/5 hover:bg-primary/10'}`}
                          >
                            <div className="flex gap-3 items-start justify-between">
                              <div 
                                className={`flex gap-3 flex-1 ${link ? 'cursor-pointer' : ''}`}
                                onClick={() => handleNotificationClick(n)}
                              >
                                <span className="material-symbols-outlined text-primary mt-0.5 text-lg">
                                  {(n.type.toUpperCase().includes('ORDER') || n.message.toLowerCase().includes('pedido')) ? 'local_shipping' : 'info'}
                                </span>
                                <div>
                                  <p className={`text-sm ${n.is_read ? 'text-secondary' : 'text-on-surface font-medium'} hover:underline`}>{n.message}</p>
                                  <span className="text-[10px] text-secondary/70 mt-1 block">
                                    {new Date(n.created_at).toLocaleString()}
                                  </span>
                                </div>
                              </div>
                              {!n.is_read && (
                                <button 
                                  onClick={(e) => handleMarkAsReadClick(e, n.id)}
                                  className="text-primary hover:bg-primary/10 p-1 rounded-full transition-colors flex items-center justify-center shrink-0 ml-2"
                                  title="Marcar como leída"
                                >
                                  <span className="material-symbols-outlined text-sm">check</span>
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <div className="p-2 border-t border-outline-variant/20">
                      <button 
                        onClick={handleMarkAllRead}
                        className="w-full py-2 text-xs text-primary font-medium hover:bg-surface-container-highest rounded transition-colors uppercase"
                      >
                        Marcar todo como leído
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
            
            <Link 
              to="/admin/configuracion"
              className="flex items-center justify-center p-2 rounded-full hover:bg-surface-container-highest transition-colors"
            >
              <span className="material-symbols-outlined text-primary">settings</span>
            </Link>
            <button onClick={handleLogout} className="md:hidden relative flex items-center justify-center p-2 rounded-full hover:bg-surface-container-highest transition-colors">
              <span className="material-symbols-outlined text-error">logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-[35] md:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Side Navigation Bar */}
      <aside className={`fixed left-0 top-0 h-full flex flex-col py-8 bg-black w-64 z-40 pt-28 transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <nav className="flex-grow overflow-y-auto admin-sidebar-scroll">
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
              <Link to="/admin/mensajes" className={`flex items-center gap-4 px-6 py-4 transition-all duration-150 font-headline font-medium text-sm ${isActive('/admin/mensajes') ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'}`}>
                <span className="material-symbols-outlined">mail</span>
                MENSAJES
              </Link>
            </li>
            <li>
              <Link to="/admin/reclamos" className={`flex items-center gap-4 px-6 py-4 transition-all duration-150 font-headline font-medium text-sm ${isActive('/admin/reclamos') ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'}`}>
                <span className="material-symbols-outlined">menu_book</span>
                RECLAMOS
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
      <main className="md:ml-64 ml-0 pt-24 md:pt-28 px-4 md:px-12 pb-20 w-full md:w-auto overflow-x-hidden">
        {children}
      </main>
    </div>
  );
};
