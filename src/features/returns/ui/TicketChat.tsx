import { useState, useRef, useEffect } from 'react';
import type { TicketMessage } from '../../../entities/ticket/model/types';


interface TicketChatProps {
  messages: TicketMessage[];
  onSendMessage: (message: string) => Promise<void>;
  isLoading: boolean;
  customerName?: string;
  viewMode?: 'admin' | 'customer';
}

export function TicketChat({ messages, onSendMessage, isLoading, customerName, viewMode = 'customer' }: TicketChatProps) {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;
    
    await onSendMessage(inputValue);
    setInputValue('');
  };

  return (
    <div className="flex flex-col h-[500px] border border-outline-variant/30 rounded-lg overflow-hidden bg-surface">
      {/* Mensajes */}
      <div className="flex-1 min-h-0 overflow-y-auto p-4 flex flex-col gap-4 bg-surface-container/10">
        {messages.length === 0 ? (
          <div className="text-center text-secondary text-sm my-auto">
            No hay mensajes en este ticket aún.
          </div>
        ) : (
          messages.map((msg) => {
            const isAdminMessage = msg.isAdmin;
            const isViewerAdmin = viewMode === 'admin';
            
            let avatarLetter, authorName, authorRole, leftBorderColor;

            if (isAdminMessage) {
              avatarLetter = isViewerAdmin ? 'T' : 'S';
              authorName = isViewerAdmin ? 'Tú' : 'Staff';
              authorRole = isViewerAdmin ? 'Staff' : '';
              leftBorderColor = isViewerAdmin ? 'border-primary' : 'border-outline-variant/30';
            } else {
              const cName = customerName || 'Cliente';
              avatarLetter = isViewerAdmin ? cName[0].toUpperCase() : 'T';
              authorName = isViewerAdmin ? cName : `Tú (${cName})`;
              authorRole = isViewerAdmin ? 'Cliente' : '';
              leftBorderColor = !isViewerAdmin ? 'border-primary' : 'border-outline-variant/30';
            }

            return (
              <div 
                key={msg.id} 
                className={`shrink-0 flex flex-col bg-surface border rounded-md shadow-sm overflow-hidden border-l-4 ${leftBorderColor}`}
              >
                <div className="flex items-center justify-between p-3 border-b border-outline-variant/30 bg-surface-container/10">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${isAdminMessage ? 'bg-primary' : 'bg-secondary'}`}>
                      {avatarLetter}
                    </div>
                    <div className="flex flex-col leading-tight">
                      <span className="font-semibold text-sm text-on-surface">{authorName}</span>
                      {authorRole && <span className="text-[10px] text-secondary">{authorRole}</span>}
                    </div>
                  </div>
                  <div className="text-[11px] text-secondary">
                    {new Date(msg.createdAt).toLocaleString()}
                  </div>
                </div>
                <div className="p-4 text-sm text-on-surface whitespace-pre-wrap">
                  {msg.message}
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="shrink-0 p-3 bg-surface border-t border-outline-variant/30 flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Escribe un mensaje para el ticket..."
          className="flex-1 bg-surface-container/20 border border-outline-variant/50 rounded-full px-4 py-2 text-sm outline-none focus:border-primary transition-colors"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={!inputValue.trim() || isLoading}
          className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center disabled:opacity-50 transition-opacity"
        >
          <span className="material-symbols-outlined text-sm">send</span>
        </button>
      </form>
    </div>
  );
}
