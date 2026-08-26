import { useGetMyTicketMessagesQuery, useSendMyTicketMessageMutation } from '../../../entities/ticket/api/ticketApi';
import type { Ticket } from '../../../entities/ticket/model/types';
import { TicketChat } from './TicketChat';
import { TICKET_STATUS_MAPPER } from '../../../entities/ticket/model/constants';

interface MyTicketDetailModalProps {
  ticket: Ticket | null;
  onClose: () => void;
}

export function MyTicketDetailModal({ ticket, onClose }: MyTicketDetailModalProps) {
  const { data: messages = [], isLoading: isLoadingMessages } = useGetMyTicketMessagesQuery(ticket?.id || 0, {
    skip: !ticket,
  });
  const [sendMessage, { isLoading: isSending }] = useSendMyTicketMessageMutation();

  if (!ticket) return null;

  const handleSendMessage = async (message: string) => {
    await sendMessage({ id: ticket.id, message }).unwrap();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="bg-surface w-full max-w-4xl rounded-xl shadow-2xl p-6 md:p-8 relative flex flex-col max-h-[90vh]">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-secondary hover:text-on-surface"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
        
        <h2 className="text-2xl font-display font-bold mb-4">Detalle de Ticket #{ticket.id}</h2>

        <div className="flex flex-col md:flex-row gap-8 flex-1 min-h-0 overflow-y-auto">
          {/* Detalles del ticket */}
          <div className="md:w-1/3 flex flex-col gap-4 border-b md:border-b-0 md:border-r border-outline-variant/30 pb-6 md:pb-0 md:pr-6">
            <div>
              <p className="text-xs font-bold uppercase text-secondary tracking-wider mb-1">Estado</p>
              <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full inline-block ${
                ticket.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
                ticket.status === 'REJECTED' ? 'bg-red-100 text-red-800' :
                ticket.status === 'COMPLETED' ? 'bg-blue-100 text-blue-800' :
                'bg-yellow-100 text-yellow-800'
              }`}>
                {TICKET_STATUS_MAPPER[ticket.status] || ticket.status}
              </span>
            </div>

            <div>
              <p className="text-xs font-bold uppercase text-secondary tracking-wider mb-1">Motivo</p>
              <p className="text-sm">{ticket.reason}</p>
            </div>

            {ticket.evidenceUrl && (
              <div>
                <p className="text-xs font-bold uppercase text-secondary tracking-wider mb-2">Evidencia</p>
                <div className="w-full aspect-square rounded-lg bg-surface-container overflow-hidden border border-outline-variant/20">
                  <img src={ticket.evidenceUrl} alt="Evidencia" className="w-full h-full object-cover" />
                </div>
              </div>
            )}
          </div>

          {/* Zona de Chat */}
          <div className="flex-1 flex flex-col h-[400px] md:h-auto">
            <h3 className="text-lg font-bold mb-4">Historial de Conversación</h3>
            {isLoadingMessages ? (
              <div className="flex-1 flex justify-center items-center">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
              </div>
            ) : (
              <TicketChat 
                messages={messages} 
                onSendMessage={handleSendMessage} 
                isLoading={isSending} 
                customerName={ticket.customerName}
                viewMode="customer"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
