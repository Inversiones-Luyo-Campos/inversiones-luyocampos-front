import { useState } from 'react';
import { AdminLayout } from '../../../shared/ui/AdminLayout';
import { useGetAuditLogsQuery } from '../../../entities/admin-audit/api/auditApi';

export const AdminAuditLogsPage = () => {
  const [limit, setLimit] = useState(50);
  const { data: logs, isLoading, isError } = useGetAuditLogsQuery({ limit });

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
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-headline font-bold text-black uppercase tracking-tighter mb-2 flex items-center gap-3">
            <span className="material-symbols-outlined text-3xl">admin_panel_settings</span>
            CAJA NEGRA (AUDITORÍA)
          </h2>
          <p className="text-sm font-headline text-secondary uppercase tracking-widest">
            HISTORIAL DE ACCIONES Y MODIFICACIONES
          </p>
        </div>
        <div>
          <select 
            value={limit} 
            onChange={(e) => setLimit(Number(e.target.value))}
            className="border border-outline-variant px-4 py-2 text-xs font-bold tracking-widest uppercase outline-none focus:border-primary"
          >
            <option value={50}>ÚLTIMOS 50</option>
            <option value={100}>ÚLTIMOS 100</option>
            <option value={500}>ÚLTIMOS 500</option>
          </select>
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
                      <details className="cursor-pointer group">
                        <summary className="font-bold tracking-widest text-[10px] uppercase text-primary outline-none">
                          VER DATOS
                        </summary>
                        <div className="mt-2 bg-gray-50 p-2 border border-gray-200 rounded max-w-[300px] max-h-[150px] overflow-auto">
                          <pre className="text-[10px] font-mono text-gray-700 whitespace-pre-wrap">
                            {typeof log.payload === 'string' && log.payload.startsWith('{') 
                              ? JSON.stringify(JSON.parse(log.payload), null, 2) 
                              : log.payload}
                          </pre>
                        </div>
                      </details>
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
    </AdminLayout>
  );
};
