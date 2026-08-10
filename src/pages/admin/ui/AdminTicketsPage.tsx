import { useState } from 'react';
import { AdminLayout } from '../../../shared/ui/AdminLayout';
import { useGetAllAdminTicketsQuery } from '../../../entities/ticket/api/ticketApi';
import type { Ticket } from '../../../entities/ticket/model/types';
import { AdminTicketsTable } from '../../../features/admin-tickets/ui/AdminTicketsTable';
import { AdminTicketDetailModal } from '../../../features/admin-tickets/ui/AdminTicketDetailModal';

export function AdminTicketsPage() {
  const [page, setPage] = useState(1);
  const limit = 10;
  
  const { data, isLoading, refetch } = useGetAllAdminTicketsQuery({ page, limit });
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);

  return (
    <AdminLayout>
      <div className="flex justify-between items-end mb-8">
        <h1 className="text-2xl font-bold font-display uppercase">Gestión de Devoluciones</h1>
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
    </AdminLayout>
  );
}
