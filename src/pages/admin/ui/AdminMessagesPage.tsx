import React, { useState } from 'react';
import { AdminLayout } from '../../../shared/ui/AdminLayout';
import { useGetMessagesQuery, useMarkAsReadMutation } from '../../../entities/support/contact/api/contactApi';
import type { ContactMessage } from '../../../entities/support/contact/model/types';

export const AdminMessagesPage: React.FC = () => {
  const [page] = useState(1);
  const { data, isLoading } = useGetMessagesQuery({ page, limit: 10 });
  const [markAsRead] = useMarkAsReadMutation();
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);

  const handleMarkAsRead = async (id: number) => {
    try {
      await markAsRead(id).unwrap();
    } catch {
      // Ignored per PR review
    }
  };

  const handleViewMessage = (msg: ContactMessage) => {
    setSelectedMessage(msg);
    if (!msg.isRead) {
      handleMarkAsRead(msg.id);
    }
  };

  return (
    <AdminLayout title="Bandeja de Mensajes">
      <div className="flex flex-col space-y-6">
        <header className="flex flex-col md:flex-row md:justify-between md:items-end mb-6">
          <div>
            <h1 className="font-headline text-3xl font-bold tracking-tight text-primary uppercase mb-2">Mensajes</h1>
            <p className="text-secondary font-body">Lee y administra los correos recibidos desde la página de Contacto.</p>
          </div>
        </header>

        <div className="bg-surface rounded-none shadow-sm border border-outline-variant/30 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left font-body">
              <thead className="bg-surface-dim border-b border-outline-variant/50">
                <tr>
                  <th className="py-4 px-6 text-xs font-bold text-secondary tracking-widest uppercase">Estado</th>
                  <th className="py-4 px-6 text-xs font-bold text-secondary tracking-widest uppercase">Fecha</th>
                  <th className="py-4 px-6 text-xs font-bold text-secondary tracking-widest uppercase">Remitente</th>
                  <th className="py-4 px-6 text-xs font-bold text-secondary tracking-widest uppercase">Correo</th>
                  <th className="py-4 px-6 text-xs font-bold text-secondary tracking-widest uppercase text-right">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/30">
                {isLoading ? (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-secondary uppercase tracking-widest text-xs">Cargando mensajes...</td>
                  </tr>
                ) : data?.data && data.data.length > 0 ? (
                  data.data.map((msg) => (
                    <tr key={msg.id} className={`hover:bg-surface-container-low transition-colors ${!msg.isRead ? 'bg-primary/5 font-medium' : ''}`}>
                      <td className="py-4 px-6">
                        {!msg.isRead ? (
                          <span className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full text-xs font-bold tracking-wider uppercase bg-[#ff3523] text-white">
                            Nuevo
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full text-xs font-bold tracking-wider uppercase bg-outline-variant/20 text-secondary">
                            Leído
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-sm text-secondary">
                        {new Date(msg.createdAt).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })}
                      </td>
                      <td className="py-4 px-6 text-sm text-primary">
                        {msg.name}
                      </td>
                      <td className="py-4 px-6 text-sm text-secondary">
                        {msg.email}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button 
                          onClick={() => handleViewMessage(msg)}
                          className="text-xs font-bold uppercase tracking-widest text-primary hover:text-[#ff3523] transition-colors"
                        >
                          Ver Mensaje
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-secondary">No hay mensajes en la bandeja.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal de Lectura */}
        {selectedMessage && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-white p-8 max-w-xl w-full shadow-2xl relative">
              <button 
                onClick={() => setSelectedMessage(null)}
                className="absolute top-4 right-4 text-secondary hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
              
              <div className="mb-8">
                <h3 className="font-headline text-2xl font-bold tracking-tight text-primary uppercase mb-1">
                  Mensaje
                </h3>
                <p className="text-secondary text-sm font-body tracking-wider uppercase">
                  {new Date(selectedMessage.createdAt).toLocaleString('es-ES', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>

              <div className="space-y-6 font-body">
                <div>
                  <p className="text-xs font-bold tracking-widest text-secondary uppercase mb-1">De:</p>
                  <p className="text-primary font-medium">{selectedMessage.name} &lt;{selectedMessage.email}&gt;</p>
                </div>
                
                <div>
                  <p className="text-xs font-bold tracking-widest text-secondary uppercase mb-2">Contenido:</p>
                  <div className="bg-surface-container-low p-6 border-l-2 border-primary/20 text-secondary leading-relaxed">
                    {selectedMessage.message}
                  </div>
                </div>
              </div>

              <div className="mt-10 flex justify-end">
                <button 
                  onClick={() => setSelectedMessage(null)}
                  className="px-8 py-3 font-bold tracking-widest text-[0.75rem] uppercase transition-all bg-primary hover:bg-primary/90 text-white"
                >
                  CERRAR
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};
