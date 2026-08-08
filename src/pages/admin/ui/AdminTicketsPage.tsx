import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '../../../shared/ui/AdminLayout';
import { useGetAllAdminTicketsQuery, useUpdateTicketStatusMutation } from '../../../entities/ticket/api/ticketApi';
import type { Ticket } from '../../../entities/ticket/model/types';

export function AdminTicketsPage() {
  const [page, setPage] = useState(1);
  const limit = 10;
  
  const { data, isLoading } = useGetAllAdminTicketsQuery({ page, limit });
  const [updateTicketStatus, { isLoading: isUpdating }] = useUpdateTicketStatusMutation();

  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [showRejectInput, setShowRejectInput] = useState(false);

  const handleApprove = async (id: number) => {
    try {
      await updateTicketStatus({ id, status: 'APPROVED' }).unwrap();
      setSelectedTicket(null);
    } catch (error) {
      console.error("Error al aprobar:", error);
      alert("Error al aprobar el ticket");
    }
  };

  const handleReject = async (id: number) => {
    if (!rejectionReason.trim()) {
      alert("Debes escribir un motivo de rechazo");
      return;
    }
    try {
      await updateTicketStatus({ id, status: 'REJECTED', adminRejectionReason: rejectionReason }).unwrap();
      setSelectedTicket(null);
      setRejectionReason('');
      setShowRejectInput(false);
    } catch (error) {
      console.error("Error al rechazar:", error);
      alert("Error al rechazar el ticket");
    }
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-end mb-8">
        <h1 className="text-2xl font-bold font-display uppercase">Gestión de Devoluciones</h1>
      </div>
      <div className="bg-surface rounded-lg shadow-sm border border-outline-variant/20 overflow-hidden">
        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
          </div>
        ) : (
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
                        {ticket.user?.firstName} {ticket.user?.lastName}
                        <div className="text-xs text-secondary">{ticket.user?.email}</div>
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
                          {ticket.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button 
                          onClick={() => {
                            setSelectedTicket(ticket);
                            setShowRejectInput(false);
                            setRejectionReason('');
                          }}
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
        )}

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
      </div>

      {selectedTicket && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">
          <div className="bg-surface w-full max-w-2xl rounded-xl shadow-2xl p-6 relative flex flex-col md:flex-row gap-6">
            <button 
              onClick={() => setSelectedTicket(null)}
              className="absolute top-4 right-4 text-secondary hover:text-on-surface"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            
            <div className="w-full md:w-1/2 flex flex-col gap-2">
              <span className="font-semibold text-sm">Evidencia:</span>
              <a href={selectedTicket.evidenceUrl} target="_blank" rel="noreferrer" className="block w-full h-64 bg-surface-container rounded-lg border border-outline-variant/20 overflow-hidden hover:opacity-90 transition-opacity">
                <img src={selectedTicket.evidenceUrl} alt="Evidencia" className="w-full h-full object-cover" />
              </a>
              <p className="text-xs text-secondary text-center mt-1">Clic en la foto para ver en grande</p>
            </div>

            <div className="w-full md:w-1/2 flex flex-col gap-4">
              <div>
                <h2 className="text-xl font-bold font-display uppercase">Ticket #{selectedTicket.id}</h2>
                <p className="text-sm text-secondary">Pedido: #{selectedTicket.orderId}</p>
              </div>

              <div>
                <p className="text-xs font-bold text-secondary uppercase mb-1">Motivo del Cliente:</p>
                <div className="p-3 bg-surface-container/30 border border-outline-variant/20 rounded text-sm italic">
                  "{selectedTicket.reason}"
                </div>
              </div>

              <div>
                 <p className="text-xs font-bold text-secondary uppercase mb-1">Petición:</p>
                 <span className="font-bold text-primary">{selectedTicket.preferredSolution}</span>
              </div>

              <div className="mt-auto pt-4 flex flex-col gap-3">
                {selectedTicket.status === 'PENDING' ? (
                  showRejectInput ? (
                    <div className="flex flex-col gap-2 animate-in fade-in zoom-in duration-200">
                      <textarea 
                        placeholder="Escribe el motivo del rechazo..."
                        value={rejectionReason}
                        onChange={(e) => setRejectionReason(e.target.value)}
                        className="w-full border border-error/50 rounded p-2 text-sm focus:border-error outline-none"
                        rows={2}
                      />
                      <div className="flex gap-2 justify-end">
                        <button 
                          onClick={() => setShowRejectInput(false)}
                          className="px-3 py-1 text-sm rounded bg-surface-container text-secondary font-semibold"
                        >
                          Cancelar
                        </button>
                        <button 
                          onClick={() => handleReject(selectedTicket.id)}
                          disabled={isUpdating}
                          className="px-3 py-1 text-sm rounded bg-error text-white font-semibold disabled:opacity-50"
                        >
                          {isUpdating ? 'Enviando...' : 'Confirmar Rechazo'}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex gap-3">
                      <button 
                        onClick={() => handleApprove(selectedTicket.id)}
                        disabled={isUpdating}
                        className="flex-1 bg-green-600 text-white font-bold py-2 rounded hover:bg-green-700 transition-colors uppercase text-sm tracking-wider disabled:opacity-50"
                      >
                        Aprobar
                      </button>
                      <button 
                        onClick={() => setShowRejectInput(true)}
                        className="flex-1 bg-error/10 text-error font-bold py-2 rounded hover:bg-error/20 transition-colors uppercase text-sm tracking-wider"
                      >
                        Rechazar
                      </button>
                    </div>
                  )
                ) : (
                  <div className="bg-surface-container p-3 rounded text-center">
                    <p className="text-sm font-semibold uppercase">Estado actual: {selectedTicket.status}</p>
                    {selectedTicket.status === 'REJECTED' && (
                      <p className="text-xs text-error mt-1">{selectedTicket.adminRejectionReason}</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
