import { Link } from 'react-router-dom';
import { AdminLayout } from '../../../shared/ui/AdminLayout';
import { ProductsTable } from '../../../features/admin/ui/ProductsTable';

export const AdminProductsPage = () => {
  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="font-headline text-4xl font-bold text-primary tracking-tighter uppercase mb-2">INVENTARIO GENERAL</h2>
            <div className="h-[1px] w-24 bg-primary"></div>
          </div>
          <Link 
            to="/admin/productos/nuevo"
            className="px-8 py-4 bg-black text-white text-[11px] font-headline font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-black/80 transition-colors shadow-md"
          >
            <span className="material-symbols-outlined text-sm">add</span>
            NUEVO PRODUCTO
          </Link>
        </div>
        
        <ProductsTable />
      </div>
    </AdminLayout>
  );
};
