import { Link, useLocation, useNavigate } from 'react-router-dom';

export function ProfileSidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    sessionStorage.removeItem('access_token');
    navigate('/login');
  };

  const isActive = (path: string) => {
    if (path === '/profile' && location.pathname === '/profile') return true;
    if (path !== '/profile' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <aside className="flex flex-row md:flex-col gap-4 md:gap-8 w-full md:w-72 h-auto md:h-full border-b md:border-b-0 md:border-r-[0.5px] border-outline-variant/10 pb-4 md:pb-0 md:py-4 overflow-x-auto whitespace-nowrap hide-scrollbar">
      <div className="hidden md:block mb-8">
        <h2 className="font-display text-xl font-semibold text-on-surface mb-1">Mi Cuenta</h2>
        <p className="font-body text-body-md text-secondary/60 text-xs uppercase tracking-widest">LUYO CAMPOS Member</p>
      </div>
      
      <nav className="flex flex-row md:flex-col gap-6 w-full items-center md:items-start px-2 md:px-0">
        <Link 
          to="/profile" 
          className={`flex items-center gap-2 md:gap-4 font-semibold group transition-all ${isActive('/profile') ? 'text-[#ff3523]' : 'text-secondary hover:text-on-surface'}`}
        >
          <span className="material-symbols-outlined text-[20px]" style={isActive('/profile') ? { fontVariationSettings: "'FILL' 1" } : {}}>person</span>
          <span className="hover:translate-x-1 transition-transform duration-200">Mi Perfil</span>
        </Link>
        
        <Link 
          to="/profile/orders" 
          className={`flex items-center gap-2 md:gap-4 font-semibold group transition-all ${isActive('/profile/orders') ? 'text-[#ff3523]' : 'text-secondary hover:text-on-surface'}`}
        >
          <span className="material-symbols-outlined text-[20px]" style={isActive('/profile/orders') ? { fontVariationSettings: "'FILL' 1" } : {}}>package_2</span>
          <span className="hover:translate-x-1 transition-transform duration-200">Mis Pedidos</span>
        </Link>

        <Link 
          to="/profile/devoluciones" 
          className={`flex items-center gap-2 md:gap-4 font-semibold group transition-all ${isActive('/profile/devoluciones') ? 'text-[#ff3523]' : 'text-secondary hover:text-on-surface'}`}
        >
          <span className="material-symbols-outlined text-[20px]" style={isActive('/profile/devoluciones') ? { fontVariationSettings: "'FILL' 1" } : {}}>assignment_return</span>
          <span className="hover:translate-x-1 transition-transform duration-200">Mis Devoluciones</span>
        </Link>
        
        <div className="md:pt-8 md:mt-8 md:border-t md:border-outline-variant/10 ml-auto md:ml-0">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 md:gap-4 text-secondary hover:text-error transition-all group w-full text-left font-semibold"
          >
            <span className="material-symbols-outlined text-[20px]">logout</span>
            <span className="hidden md:inline hover:translate-x-1 transition-transform duration-200">Cerrar Sesión</span>
          </button>
        </div>
      </nav>
    </aside>
  );
}
