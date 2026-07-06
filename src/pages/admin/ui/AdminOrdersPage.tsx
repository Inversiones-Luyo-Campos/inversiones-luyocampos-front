import { AdminLayout } from '../../../shared/ui/AdminLayout';
import { OrdersTable } from '../../../features/admin-orders/ui/OrdersTable';

export const AdminOrdersPage = () => {
  return (
    <AdminLayout>
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-headline font-bold text-black uppercase tracking-tighter mb-2">GESTIÓN DE PEDIDOS</h2>
          <p className="text-sm font-headline text-secondary uppercase tracking-widest">
            PANEL DE CONTROL DE VENTAS Y ESTADOS DE ENVÍO
          </p>
        </div>
      </div>
      
      <OrdersTable />
    </AdminLayout>
  );
};
