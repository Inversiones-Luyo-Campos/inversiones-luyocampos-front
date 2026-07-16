import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '@/app/store';

export const Navbar = () => {
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="bg-[#f9f9f9]/80 backdrop-blur-md dark:bg-[#160000]/80 docked full-width top-0 z-50 transition-opacity duration-300">
      <div className="flex justify-between items-center w-full px-12 py-6 max-w-[1920px] mx-auto">
        <div className="flex items-center gap-12">
          <a className="text-2xl font-serif tracking-tighter text-[#160000] dark:text-[#f9f9f9]" href="#">LUYO CAMPOS</a>
          <div className="hidden md:flex gap-8 items-center">
            <a className="text-[#ff3523] border-b-2 border-[#ff3523] pb-1 font-semibold text-[0.875rem] tracking-wide" href="#">INICIO</a>
            <a className="text-[#476083] dark:text-[#f9f9f9]/70 hover:text-[#160000] transition-colors text-[0.875rem] tracking-wide" href="#">MODA Y TEXTIL</a>
            <a className="text-[#476083] dark:text-[#f9f9f9]/70 hover:text-[#160000] transition-colors text-[0.875rem] tracking-wide" href="#">NOVEDADES E IMPORTACIONES</a>
            <a className="text-[#476083] dark:text-[#f9f9f9]/70 hover:text-[#160000] transition-colors text-[0.875rem] tracking-wide" href="#">OFERTAS</a>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <button className="hover:opacity-70 transition-opacity duration-300 active:scale-95 ease-in-out">
            <span className="material-symbols-outlined text-xl">search</span>
          </button>

          <Link to="/login" className="hover:opacity-70 transition-opacity duration-300 active:scale-95 ease-in-out flex items-center justify-center">
            <span className="material-symbols-outlined text-xl">person</span>
          </Link>

          <Link to="/carrito" className="hover:opacity-70 transition-opacity duration-300 active:scale-95 ease-in-out relative flex items-center justify-center">
            <span className="material-symbols-outlined text-xl">shopping_bag</span>
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-on-primary-container text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};
