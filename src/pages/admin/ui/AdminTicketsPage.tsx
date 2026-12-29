import { useState } from 'react';
import { AdminLayout } from '../../../shared/ui/AdminLayout';
import { useGetAllAdminTicketsQuery } from '../../../entities/ticket/api/ticketApi';
import type { Ticket } from '../../../entities/ticket/model/types';
import { AdminTicketsTable } from '../../../features/admin-tickets/ui/AdminTicketsTable';
import { AdminTicketDetailModal } from '../../../features/admin-tickets/ui/AdminTicketDetailModal';
import { CreateManualReturnModal } from '../../../features/admin-tickets/ui/CreateManualReturnModal';

export function AdminTicketsPage() {
  const [page, setPage] = useState(1);
  const [orderIdSearch, setOrderIdSearch] = useState('');
  const [showManualReturnModal, setShowManualReturnModal] = useState(false);
  const limit = 10;
  
  const { data, isLoading, refetch } = useGetAllAdminTicketsQuery({ 
    page, 
    limit,
    ...(orderIdSearch ? { orderId: orderIdSearch } : {})
  });
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);

  return (
    <AdminLayout>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8">
        <h1 className="text-2xl font-bold font-display uppercase">Gestión de Devoluciones</h1>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <label className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary">
              BUSCAR PEDIDO:
            </label>
            <input 
              type="text"
              placeholder="Ej. 15"
              value={orderIdSearch}
              onChange={(e) => {
                setOrderIdSearch(e.target.value);
                setPage(1);
              }}
              className="border border-outline-variant bg-white text-xs px-3 py-2 outline-none w-32 focus:border-primary"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowManualReturnModal(true)}
            className="bg-black text-white px-4 py-2 text-[10px] font-headline font-bold uppercase tracking-widest hover:bg-black/85 flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[15px]">add</span>
            DEVOLUCIÓN MANUAL
          </button>
        </div>
      </div>
      
      <div className="bg-surface rounded-lg shadow-sm border border-outline-variant/20 overflow-hidden">
        <AdminTicketsTable 
          data={data} 
          isLoading={isLoading} 
          page={page} 
          setPage={setPage} 
          onViewDetail={setSelectedTicket} 
        />
      </div>

      <AdminTicketDetailModal 
        ticket={selectedTicket} 
        onClose={() => setSelectedTicket(null)}
        onSuccess={() => refetch()}
      />

      {showManualReturnModal && (
        <CreateManualReturnModal
          onClose={() => setShowManualReturnModal(false)}
          onSuccess={() => refetch()}
        />
      )}
    </AdminLayout>
  );
}
