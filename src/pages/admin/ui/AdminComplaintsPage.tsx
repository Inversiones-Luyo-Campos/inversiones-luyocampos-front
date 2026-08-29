import { Link } from 'react-router-dom';
import { useState } from 'react';
import { AdminLayout } from '../../../shared/ui/AdminLayout';
import { useGetAdminComplaintsQuery } from '../../../entities/support/complaints/api/complaintsApi';

export const AdminComplaintsPage = () => {
  const [page, setPage] = useState(1);
  const [exportError, setExportError] = useState('');
  const { data, isLoading, isFetching } = useGetAdminComplaintsQuery({ page, limit: 10 });

  const handleExport = async () => {
    try {
      setExportError('');
      const token = sessionStorage.getItem('access_token');
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000/api'}/admin/complaints/export`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ data: data?.data || [] })
      });
      if (!response.ok) throw new Error('Error al exportar');
      
      const csvText = await response.text();
      const blob = new Blob([csvText], { type: 'text/csv;charset=utf-8;' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `reclamos_${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
    } catch {
      setExportError('Hubo un error al generar o descargar el archivo CSV.');
    }
  };

  return (
    <AdminLayout>
      {exportError && (
        <div className="mb-6 p-4 bg-error/10 border-l-4 border-error rounded-md text-error text-sm font-bold">
          {exportError}
        </div>
      )}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary mb-2 uppercase tracking-widest">
            Libro de Reclamaciones
          </h1>
          <p className="text-secondary font-body">
            Gestión de quejas y reclamos ingresados por los clientes.
          </p>
        </div>
        <button 
          onClick={handleExport}
          className="bg-zinc-900 hover:bg-black text-white px-6 py-3 rounded text-xs font-bold tracking-widest uppercase transition-colors flex items-center gap-2 whitespace-nowrap w-full md:w-auto justify-center"
        >
          <span className="material-symbols-outlined text-sm">download</span>
          Exportar a CSV
        </button>
      </div>

      <div className="bg-white border border-outline-variant/30 rounded-lg overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant/30">
                <th className="p-4 text-xs font-bold text-secondary uppercase tracking-widest">ID / Fecha</th>
                <th className="p-4 text-xs font-bold text-secondary uppercase tracking-widest">Cliente</th>
                <th className="p-4 text-xs font-bold text-secondary uppercase tracking-widest">Tipo</th>
                <th className="p-4 text-xs font-bold text-secondary uppercase tracking-widest">Estado</th>
                <th className="p-4 text-xs font-bold text-secondary uppercase tracking-widest text-right">Acción</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-secondary">Cargando reclamos...</td>
                </tr>
              ) : data?.data?.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-secondary">No hay reclamos registrados.</td>
                </tr>
              ) : (
                data?.data.map((complaint) => (
                  <tr key={complaint.trackingCode} className={`border-b border-outline-variant/10 hover:bg-surface-container-lowest transition-colors ${isFetching ? 'opacity-50' : ''}`}>
                    <td className="p-4">
                      <span className="block font-bold text-primary">#{complaint.trackingCode}</span>
                      <span className="text-xs text-secondary">{new Date(complaint.createdAt).toLocaleDateString()}</span>
                    </td>
                    <td className="p-4">
                      <span className="block font-medium text-on-surface">{complaint.consumerName}</span>
                      <span className="text-xs text-secondary">{complaint.documentType}: {complaint.documentNumber}</span>
                    </td>
                    <td className="p-4">
                      <span className={`inline-block px-2 py-1 text-[10px] font-bold rounded ${complaint.type === 'RECLAMO' ? 'bg-orange-100 text-orange-800' : 'bg-blue-100 text-blue-800'}`}>
                        {complaint.type}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded ${complaint.status === 'RESOLVED' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                        <span className="material-symbols-outlined text-[12px]">
                          {complaint.status === 'RESOLVED' ? 'check_circle' : 'pending'}
                        </span>
                        {complaint.status === 'RESOLVED' ? 'Resuelto' : 'Pendiente'}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <Link 
                        to={`/admin/reclamos/${complaint.trackingCode}`}
                        className="text-primary hover:text-black font-bold text-xs tracking-widest uppercase transition-colors"
                      >
                        Ver Detalle
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {data?.meta && data.meta.totalPages > 1 && (
          <div className="p-4 border-t border-outline-variant/30 flex justify-between items-center bg-surface-container-lowest">
            <span className="text-xs text-secondary font-medium">
              Página {data.meta.page} de {data.meta.totalPages} (Total: {data.meta.total})
            </span>
            <div className="flex gap-2">
              <button 
                disabled={data.meta.page === 1}
                onClick={() => setPage(p => Math.max(1, p - 1))}
                className="p-2 border border-outline-variant/50 rounded hover:bg-surface-container-low disabled:opacity-50 transition-colors"
              >
                <span className="material-symbols-outlined text-sm block">chevron_left</span>
              </button>
              <button 
                disabled={data.meta.page === data.meta.totalPages}
                onClick={() => setPage(p => p + 1)}
                className="p-2 border border-outline-variant/50 rounded hover:bg-surface-container-low disabled:opacity-50 transition-colors"
              >
                <span className="material-symbols-outlined text-sm block">chevron_right</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};
