import { useState } from 'react';
import { AdminLayout } from '../../../shared/ui/AdminLayout';
import { useGetAuditLogsQuery } from '../../../entities/admin-audit/api/auditApi';
import { DateTimePicker } from '../../../shared/ui/DateTimePicker';

export const AdminAuditLogsPage = () => {
  const [limit, setLimit] = useState(50);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [selectedPayload, setSelectedPayload] = useState<string | null>(null);
  
  // Format local datetime-local value to ISO string for backend
  const formatForBackend = (dateStr: string) => {
    if (!dateStr) return undefined;
    return new Date(dateStr).toISOString();
  };

  const { data: logs, isLoading, isError } = useGetAuditLogsQuery({ 
    limit,
    startDate: formatForBackend(startDate),
    endDate: formatForBackend(endDate)
  });

  const getMethodColor = (action: string) => {
    switch (action.toUpperCase()) {
      case 'POST': return 'bg-green-100 text-green-800 border-green-200';
      case 'PUT': 
      case 'PATCH': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'DELETE': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <AdminLayout>
      <div className="mb-8 flex flex-col xl:flex-row justify-between items-start xl:items-end gap-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-headline font-bold text-black uppercase tracking-tighter mb-2 flex items-center gap-3">
            <span className="material-symbols-outlined text-3xl">admin_panel_settings</span>
            CAJA NEGRA (AUDITORÍA)
          </h2>
          <p className="text-sm font-headline text-secondary uppercase tracking-widest">
            HISTORIAL DE ACCIONES Y MODIFICACIONES
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full xl:w-auto">
          <div className="flex items-center gap-2">
            <div className="flex flex-col">
              <label className="text-[9px] font-bold tracking-widest text-secondary uppercase mb-1">Desde</label>
              <div className="w-[180px]">
                <DateTimePicker 
                  selected={startDate} 
                  onChange={(date) => setStartDate(date)} 
                  className="!p-2 !py-2 !text-xs !pr-8" 
                />
              </div>
            </div>
            <div className="flex flex-col">
              <label className="text-[9px] font-bold tracking-widest text-secondary uppercase mb-1">Hasta</label>
              <div className="w-[180px]">
                <DateTimePicker 
                  selected={endDate} 
                  onChange={(date) => setEndDate(date)} 
                  className="!p-2 !py-2 !text-xs !pr-8" 
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col">
            <label className="text-[9px] font-bold tracking-widest text-secondary uppercase mb-1">Límite</label>
            <select 
              value={limit} 
              onChange={(e) => setLimit(Number(e.target.value))}
              className="border border-outline-variant pl-4 pr-8 py-2 text-xs font-bold tracking-widest uppercase outline-none focus:border-primary h-[34px]"
            >
              <option value={50}>ÚLTIMOS 50</option>
              <option value={100}>ÚLTIMOS 100</option>
              <option value={500}>ÚLTIMOS 500</option>
            </select>
          </div>
        </div>
      </div>
      
      <div className="bg-white border border-outline-variant shadow-sm overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-surface-container-lowest text-[10px] font-headline font-bold uppercase tracking-widest text-secondary border-b border-outline-variant/50">
            <tr>
              <th className="px-6 py-4">ID REGISTRO</th>
              <th className="px-6 py-4">FECHA Y HORA</th>
              <th className="px-6 py-4">ACCIÓN</th>
              <th className="px-6 py-4">RUTA (ENDPOINT)</th>
              <th className="px-6 py-4 text-center">ADMINISTRADOR</th>
              <th className="px-6 py-4">DATOS (PAYLOAD)</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center font-headline font-bold uppercase tracking-widest text-secondary">
                  Cargando registros...
                </td>
              </tr>
            ) : isError || !logs ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center font-headline font-bold uppercase tracking-widest text-error">
                  Error al cargar registros de auditoría.
                </td>
              </tr>
            ) : logs.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center font-headline font-bold uppercase tracking-widest text-secondary">
                  No se encontraron registros.
                </td>
              </tr>
            ) : (
              logs.map((log) => (
                <tr key={log._id} className="border-b border-outline-variant/30 hover:bg-surface-container-lowest transition-colors">
                  <td className="px-6 py-4 font-bold text-[10px] text-secondary">
                    {typeof log._id === 'string' ? log._id.slice(-6).toUpperCase() : `#${log._id}`}
                  </td>
                  <td className="px-6 py-4 text-xs">
                    {new Date(log.createdAt).toLocaleString('es-PE', {
                      day: '2-digit', month: '2-digit', year: 'numeric',
                      hour: '2-digit', minute: '2-digit', second: '2-digit'
                    })}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-[10px] font-bold tracking-widest border ${getMethodColor(log.action)}`}>
                      {log.action}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-xs font-mono text-secondary break-all max-w-[200px]">
                    {log.route}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <p className="font-bold text-xs uppercase tracking-tight">{log.adminName || 'Desconocido'}</p>
                    <p className="text-[10px] text-secondary tracking-widest">{log.adminEmail || '-'}</p>
                  </td>
                  <td className="px-6 py-4 text-xs">
                    {log.payload ? (
                      <button 
                        onClick={() => setSelectedPayload(log.payload)}
                        className="font-bold tracking-widest text-[10px] uppercase text-primary outline-none hover:underline flex items-center gap-1"
                      >
                        <span className="material-symbols-outlined text-xs">visibility</span>
                        VER DATOS
                      </button>
                    ) : (
                      <span className="text-[10px] text-secondary uppercase tracking-widest">Vacío</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {selectedPayload && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white p-6 max-w-2xl w-full shadow-2xl border-t-4 border-black relative max-h-[90vh] flex flex-col">
            <button onClick={() => setSelectedPayload(null)} className="absolute top-4 right-4 text-secondary hover:text-black transition-colors">
              <span className="material-symbols-outlined">close</span>
            </button>
            <h3 className="text-lg font-headline font-bold text-[#160000] mb-4 uppercase tracking-tighter flex items-center gap-2">
              <span className="material-symbols-outlined">data_object</span>
              DATOS ENVIADOS (PAYLOAD)
            </h3>
            <div className="bg-surface-container-lowest p-4 border border-outline-variant overflow-auto flex-1">
              <pre className="text-xs font-mono text-black whitespace-pre-wrap">
                {typeof selectedPayload === 'string' && selectedPayload.startsWith('{') 
                  ? JSON.stringify(JSON.parse(selectedPayload), null, 2) 
                  : selectedPayload}
              </pre>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};
