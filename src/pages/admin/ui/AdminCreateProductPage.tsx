import { useNavigate } from 'react-router-dom';
import { CreateProductForm } from '../../../features/create-product/ui/CreateProductForm';

export const AdminCreateProductPage = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem('access_token');
    navigate('/login');
  };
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
              <span className="font-headline font-bold text-sm tracking-tight uppercase">HÉCTOR LUYO</span>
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
              <a href="#" className="text-zinc-400 flex items-center gap-4 px-6 py-4 hover:text-white hover:bg-zinc-900 transition-all duration-150 font-headline font-medium text-sm">
                <span className="material-symbols-outlined">grid_view</span>
                DASHBOARD
              </a>
            </li>
            <li>
              <a href="#" className="text-zinc-400 flex items-center gap-4 px-6 py-4 hover:text-white hover:bg-zinc-900 transition-all duration-150 font-headline font-medium text-sm">
                <span className="material-symbols-outlined">shopping_cart</span>
                PEDIDOS
              </a>
            </li>
            <li>
              <a href="#" className="bg-zinc-800 text-white flex items-center gap-4 px-6 py-4 transition-all duration-150 font-headline font-medium text-sm">
                <span className="material-symbols-outlined">inventory_2</span>
                INVENTARIO / STOCK
              </a>
            </li>
            <li>
              <a href="#" className="text-zinc-400 flex items-center gap-4 px-6 py-4 hover:text-white hover:bg-zinc-900 transition-all duration-150 font-headline font-medium text-sm">
                <span className="material-symbols-outlined">group</span>
                CLIENTES
              </a>
            </li>
            <li>
              <a href="#" className="text-zinc-400 flex items-center gap-4 px-6 py-4 hover:text-white hover:bg-zinc-900 transition-all duration-150 font-headline font-medium text-sm">
                <span className="material-symbols-outlined">monitoring</span>
                REPORTES
              </a>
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
        <CreateProductForm />
      </main>
    </div>
  );
};
