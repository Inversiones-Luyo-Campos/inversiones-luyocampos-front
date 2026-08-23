import { Link } from 'react-router-dom';
import type { Ticket, PaginatedResult } from '../../../entities/ticket/model/types';
import { TICKET_STATUS_MAPPER } from '../../../entities/ticket/model/constants';

interface AdminTicketsTableProps {
  data: PaginatedResult<Ticket> | undefined;
  isLoading: boolean;
  page: number;
  setPage: (page: number) => void;
  onViewDetail: (ticket: Ticket) => void;
}

export function AdminTicketsTable({ data, isLoading, page, setPage, onViewDetail }: AdminTicketsTableProps) {
  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-container/50 border-b border-outline-variant/30 text-secondary uppercase text-xs tracking-wider">
              <th className="p-4 font-semibold">Ticket ID</th>
              <th className="p-4 font-semibold">Cliente</th>
              <th className="p-4 font-semibold">Pedido ID</th>
              <th className="p-4 font-semibold">Tipo</th>
              <th className="p-4 font-semibold">Estado</th>
              <th className="p-4 font-semibold text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {data?.items?.length ? (
              data.items.map((ticket) => (
                <tr key={ticket.id} className="border-b border-outline-variant/10 hover:bg-surface-container/20 transition-colors">
                  <td className="p-4 text-sm font-semibold">#{ticket.id}</td>
                  <td className="p-4 text-sm">
                    <span className="font-semibold">{ticket.customerId}</span>
                    {ticket.user && (
                      <div className="text-xs text-secondary mt-1">
                        {ticket.user.firstName} {ticket.user.lastName}
                      </div>
                    )}
                  </td>
                  <td className="p-4 text-sm">
                    <Link to={`/admin/pedidos/${ticket.orderId}`} className="text-primary hover:underline">
                      #{ticket.orderId}
                    </Link>
                  </td>
                  <td className="p-4 text-sm font-semibold">{ticket.preferredSolution}</td>
                  <td className="p-4 text-sm">
                    <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full ${
                      ticket.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
                      ticket.status === 'REJECTED' ? 'bg-red-100 text-red-800' :
                      ticket.status === 'COMPLETED' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {TICKET_STATUS_MAPPER[ticket.status] || ticket.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button 
                      onClick={() => onViewDetail(ticket)}
                      className="text-primary hover:text-primary/80 font-semibold text-sm uppercase tracking-wider"
                    >
                      Ver Detalle
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="p-8 text-center text-secondary">
                  No hay tickets de devolución registrados
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {data && data.totalPages > 1 && (
        <div className="p-4 border-t border-outline-variant/30 flex justify-between items-center text-sm">
          <button 
            disabled={page === 1} 
            onClick={() => setPage(page - 1)}
            className="px-3 py-1 border border-outline-variant/30 rounded disabled:opacity-50"
          >
            Anterior
          </button>
          <span className="text-secondary">Página {page} de {data.totalPages}</span>
          <button 
            disabled={page === data.totalPages} 
            onClick={() => setPage(page + 1)}
            className="px-3 py-1 border border-outline-variant/30 rounded disabled:opacity-50"
          >
            Siguiente
          </button>
        </div>
      )}
    </>
  );
}
