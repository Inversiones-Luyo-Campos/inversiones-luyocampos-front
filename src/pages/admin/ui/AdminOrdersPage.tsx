import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AdminLayout } from '../../../shared/ui/AdminLayout';
import { OrdersTable } from '../../../features/admin-orders/ui/OrdersTable';
import { CreateManualOrderModal } from '../../../features/admin-orders/ui/CreateManualOrderModal';

export const AdminOrdersPage = () => {
  const [isManualModalOpen, setIsManualModalOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <AdminLayout>
      <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-headline font-bold text-black uppercase tracking-tighter mb-2">
            GESTIÓN DE PEDIDOS Y VENTAS
          </h2>
          <p className="text-sm font-headline text-secondary uppercase tracking-widest">
            PANEL DE CONTROL DE VENTAS WEB, MANUALES, HISTORIAL Y CUENTAS POR COBRAR
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsManualModalOpen(true)}
          className="bg-black text-white px-5 py-3 text-xs font-headline font-bold uppercase tracking-widest hover:bg-zinc-800 transition-colors flex items-center gap-2 shadow-sm"
        >
          <span className="material-symbols-outlined text-base">add_shopping_cart</span>
          REGISTRAR VENTA MANUAL
        </button>
      </div>

      <OrdersTable />

      {isManualModalOpen && (
        <CreateManualOrderModal
          onClose={() => setIsManualModalOpen(false)}
          onSuccess={(createdOrderId) => {
            navigate(`/admin/pedidos/${createdOrderId}`);
          }}
        />
      )}
    </AdminLayout>
  );
};
