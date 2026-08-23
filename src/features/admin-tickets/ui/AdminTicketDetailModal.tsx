import { useState } from 'react';
import type { Ticket } from '../../../entities/ticket/model/types';
import { useUpdateTicketStatusMutation, useGetAdminTicketMessagesQuery, useSendAdminTicketMessageMutation } from '../../../entities/ticket/api/ticketApi';
import { TicketChat } from '../../returns/ui/TicketChat';
import { TICKET_STATUS_MAPPER } from '../../../entities/ticket/model/constants';

interface AdminTicketDetailModalProps {
  ticket: Ticket | null;
  onClose: () => void;
  onSuccess?: () => void;
}

export function AdminTicketDetailModal({ ticket, onClose, onSuccess }: AdminTicketDetailModalProps) {
  const [updateTicketStatus, { isLoading: isUpdating }] = useUpdateTicketStatusMutation();
  const [rejectionReason, setRejectionReason] = useState('');
  const [showRejectInput, setShowRejectInput] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const { data: messages = [], isLoading: isLoadingMessages } = useGetAdminTicketMessagesQuery(ticket?.id || 0, {
    skip: !ticket,
  });
  const [sendMessage, { isLoading: isSending }] = useSendAdminTicketMessageMutation();

  if (!ticket) return null;

  const handleApprove = async () => {
    try {
      setErrorMsg('');
      await updateTicketStatus({ id: ticket.id, status: 'APPROVED' }).unwrap();
      onSuccess?.();
      onClose();
    } catch {
      setErrorMsg('Error al aprobar el ticket. Por favor, intente de nuevo.');
    }
  };

  const handleReject = async () => {
    if (!rejectionReason.trim()) {
      setErrorMsg('Debes escribir un motivo de rechazo');
      return;
    }
    try {
      setErrorMsg('');
      await updateTicketStatus({ id: ticket.id, status: 'REJECTED', adminRejectionReason: rejectionReason }).unwrap();
      onSuccess?.();
      onClose();
    } catch {
      setErrorMsg('Error al rechazar el ticket. Por favor, intente de nuevo.');
    }
  };

  const handleSendMessage = async (message: string) => {
    await sendMessage({ id: ticket.id, message }).unwrap();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">
      <div className="bg-surface w-full max-w-4xl rounded-xl shadow-2xl p-6 relative flex flex-col max-h-[90vh]">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-secondary hover:text-on-surface"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
        
        <h2 className="text-2xl font-bold font-display uppercase mb-4">Ticket #{ticket.id}</h2>

        <div className="flex flex-col md:flex-row gap-6 flex-1 min-h-0 overflow-y-auto">
          {/* Detalles e imagen */}
          <div className="w-full md:w-1/3 flex flex-col gap-4 border-b md:border-b-0 md:border-r border-outline-variant/30 pb-6 md:pb-0 md:pr-6">
            <div>
              <p className="text-xs font-bold text-secondary uppercase mb-1">Cliente:</p>
              <p className="text-sm font-semibold">{ticket.customerId}</p>
              {ticket.user && (
                <p className="text-xs text-secondary">{ticket.user.firstName} {ticket.user.lastName} ({ticket.user.email})</p>
              )}
            </div>
            
            <div>
               <p className="text-xs font-bold text-secondary uppercase mb-1">Petición:</p>
               <span className="font-bold text-primary">{ticket.preferredSolution}</span>
            </div>

            <div>
              <p className="text-xs font-bold text-secondary uppercase mb-1">Motivo del Cliente:</p>
              <div className="p-3 bg-surface-container/30 border border-outline-variant/20 rounded text-sm italic">
                "{ticket.reason}"
              </div>
            </div>

            {ticket.evidenceUrl && (
              <div className="flex flex-col gap-2">
                <span className="font-semibold text-sm">Evidencia:</span>
                <a href={ticket.evidenceUrl} target="_blank" rel="noreferrer" className="block w-full aspect-square bg-surface-container rounded-lg border border-outline-variant/20 overflow-hidden hover:opacity-90 transition-opacity">
                  <img src={ticket.evidenceUrl} alt="Evidencia" className="w-full h-full object-cover" />
                </a>
                <p className="text-xs text-secondary text-center mt-1">Clic en la foto para ver en grande</p>
              </div>
            )}

            {/* Acciones del Admin */}
            <div className="mt-auto pt-4 flex flex-col gap-3">
              {errorMsg && (
                <div className="bg-error/10 text-error p-3 rounded text-sm text-center mb-2">
                  {errorMsg}
                </div>
              )}
              
              {ticket.status === 'PENDING' ? (
                showRejectInput ? (
                  <div className="flex flex-col gap-2 animate-in fade-in zoom-in duration-200">
                    <textarea 
                      placeholder="Escribe el motivo del rechazo..."
                      value={rejectionReason}
                      onChange={(e) => {
                        setRejectionReason(e.target.value);
                        setErrorMsg('');
                      }}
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
                        onClick={handleReject}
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
                      onClick={handleApprove}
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
                  <p className="text-sm font-semibold uppercase">Estado actual: {TICKET_STATUS_MAPPER[ticket.status] || ticket.status}</p>
                  {ticket.status === 'REJECTED' && (
                    <p className="text-xs text-error mt-1">{ticket.adminRejectionReason}</p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Zona de Chat */}
          <div className="w-full md:w-2/3 flex flex-col h-[400px] md:h-auto">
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
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
