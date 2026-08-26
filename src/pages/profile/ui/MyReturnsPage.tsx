import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../../../widgets/header/ui/Header';
import { Footer } from '../../../widgets/footer/ui/Footer';
import { ProfileSidebar } from '../../../widgets/profile/ui/ProfileSidebar';
import { useGetMyTicketsQuery } from '../../../entities/ticket/api/ticketApi';
import { MyTicketDetailModal } from '../../../features/returns/ui/MyTicketDetailModal';
import type { Ticket } from '../../../entities/ticket/model/types';
import { TICKET_STATUS_MAPPER } from '../../../entities/ticket/model/constants';

export function MyReturnsPage() {
  const [page, setPage] = useState(1);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const limit = 10;
  
  const { data, isLoading } = useGetMyTicketsQuery({ page, limit });

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface font-body">
      <Header />
      
      <main className="flex-1 pt-32 pb-24 px-6 md:px-12 max-w-[1440px] w-full mx-auto">
        <div className="flex flex-col md:flex-row gap-16">
          <ProfileSidebar />
          
          <div className="flex-1">
            <header className="mb-12">
              <h1 className="serif-display text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-2">Mis Devoluciones</h1>
              <p className="text-secondary font-light">
                Revisa el estado de tus solicitudes de cambio o reembolso
              </p>
            </header>
            
            {isLoading ? (
              <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary"></div>
              </div>
            ) : data?.items?.length ? (
              <div className="flex flex-col gap-6">
                {data.items.map((ticket) => (
                  <div key={ticket.id} className="border border-outline-variant/30 rounded-lg p-6 bg-surface flex flex-col md:flex-row gap-6 md:items-center justify-between">
                    
                    <div className="flex gap-6 items-start">
                      <div className="w-24 h-24 rounded-lg bg-surface-container overflow-hidden flex-shrink-0 border border-outline-variant/20">
                        <img 
                          src={ticket.evidenceUrl} 
                          alt="Evidencia" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-lg">Reclamo #{ticket.id}</span>
                          <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full ${
                            ticket.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
                            ticket.status === 'REJECTED' ? 'bg-red-100 text-red-800' :
                            ticket.status === 'COMPLETED' ? 'bg-blue-100 text-blue-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {TICKET_STATUS_MAPPER[ticket.status] || ticket.status}
                          </span>
                        </div>
                        <p className="text-sm text-secondary">
                          Pedido Original: <Link to={`/profile/orders/${ticket.orderId}`} className="text-primary hover:underline font-semibold">#{ticket.orderId}</Link>
                        </p>
                        <p className="text-sm font-semibold uppercase tracking-wider text-secondary">
                          Solicitud de: {ticket.preferredSolution}
                        </p>
                        <p className="text-sm text-on-surface/80 line-clamp-2 italic mt-1">
                          "{ticket.reason}"
                        </p>
                      </div>
                    </div>

                    {ticket.status === 'REJECTED' && ticket.adminRejectionReason && (
                      <div className="bg-error/10 p-4 rounded-lg max-w-sm mt-4 md:mt-0">
                        <p className="text-xs font-bold text-error uppercase mb-1">Motivo de rechazo:</p>
                        <p className="text-sm text-error">{ticket.adminRejectionReason}</p>
                      </div>
                    )}

                    <div className="mt-4 md:mt-0 md:ml-auto">
                      <button
                        onClick={() => setSelectedTicket(ticket)}
                        className="px-4 py-2 bg-primary/10 text-primary font-bold text-sm rounded hover:bg-primary/20 transition-colors w-full md:w-auto"
                      >
                        Ver Detalle y Chat
                      </button>
                    </div>
                  </div>
                ))}
                
                {data.totalPages > 1 && (
                  <div className="flex justify-between mt-8">
                    <button 
                      disabled={page === 1} 
                      onClick={() => setPage(page - 1)}
                      className="px-4 py-2 border border-outline-variant/30 rounded disabled:opacity-50"
                    >
                      Anterior
                    </button>
                    <span className="py-2">Página {page} de {data.totalPages}</span>
                    <button 
                      disabled={page === data.totalPages} 
                      onClick={() => setPage(page + 1)}
                      className="px-4 py-2 border border-outline-variant/30 rounded disabled:opacity-50"
                    >
                      Siguiente
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-20 bg-surface-container/20 rounded-lg border border-outline-variant/10">
                <span className="material-symbols-outlined text-5xl text-secondary/30 mb-4">assignment_return</span>
                <h3 className="font-display text-xl text-secondary mb-2">Sin devoluciones</h3>
                <p className="text-sm text-secondary/70">Aún no has solicitado ningún cambio o reembolso.</p>
              </div>
            )}
            
          </div>
        </div>
      </main>
      
      <Footer />

      <MyTicketDetailModal 
        ticket={selectedTicket} 
        onClose={() => setSelectedTicket(null)} 
      />
    </div>
  );
}
