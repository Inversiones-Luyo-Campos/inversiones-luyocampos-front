import { AdminLayout } from '../../../shared/ui/AdminLayout';
import { CustomersTable } from '../../../features/admin-customers/ui/CustomersTable';

export const AdminCustomersPage = () => {
  return (
    <AdminLayout>
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-headline font-bold text-black uppercase tracking-tighter mb-2">BASE DE CLIENTES</h2>
          <p className="text-sm font-headline text-secondary uppercase tracking-widest">
            DIRECTORIO DE USUARIOS Y COMPORTAMIENTO DE COMPRA
          </p>
        </div>
      </div>
      
      <CustomersTable />
    </AdminLayout>
  );
};
