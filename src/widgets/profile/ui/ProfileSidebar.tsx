import { useNavigate } from 'react-router-dom';

export function ProfileSidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem('access_token');
    navigate('/login');
  };

  return (
    <aside className="hidden md:flex flex-col gap-8 w-72 h-full border-r-[0.5px] border-outline-variant/10 py-4">
      <div className="mb-8">
        <h2 className="font-display text-xl font-semibold text-on-surface mb-1">Mi Cuenta</h2>
        <p className="font-body text-body-md text-secondary/60 text-xs uppercase tracking-widest">LUYO CAMPOS Member</p>
      </div>
      
      <nav className="flex flex-col gap-6">
        <a className="flex items-center gap-4 text-on-primary-container font-semibold group transition-all" href="/profile">
          <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>person</span>
          <span className="hover:translate-x-1 transition-transform duration-200">Mi Perfil</span>
        </a>
        
        <a className="flex items-center gap-4 text-secondary hover:text-on-surface group transition-all" href="/profile/orders">
          <span className="material-symbols-outlined text-[20px]">package_2</span>
          <span className="hover:translate-x-1 transition-transform duration-200">Mis Pedidos</span>
        </a>

        <a className="flex items-center gap-4 text-secondary hover:text-on-surface group transition-all" href="/profile/devoluciones">
          <span className="material-symbols-outlined text-[20px]">assignment_return</span>
          <span className="hover:translate-x-1 transition-transform duration-200">Mis Devoluciones</span>
        </a>
        
        <div className="pt-8 mt-8 border-t border-outline-variant/10">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-4 text-secondary hover:text-error transition-all group w-full text-left"
          >
            <span className="material-symbols-outlined text-[20px]">logout</span>
            <span className="hover:translate-x-1 transition-transform duration-200">Cerrar Sesión</span>
          </button>
        </div>
      </nav>
    </aside>
  );
}
