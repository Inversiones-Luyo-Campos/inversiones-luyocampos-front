import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { AdminLayout } from '../../../shared/ui/AdminLayout';
import { useGetAdminComplaintByIdQuery, useResolveComplaintMutation } from '../../../entities/support/complaints/api/complaintsApi';

export const AdminComplaintDetailPage = () => {
  const { id: trackingCode } = useParams<{ id: string }>();
  const { data: complaint, isLoading, isError } = useGetAdminComplaintByIdQuery(trackingCode!);
  const [resolveComplaint, { isLoading: isResolving }] = useResolveComplaintMutation();
  const [response, setResponse] = useState('');
  const [successMsg, setSuccessMsg] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleResolve = async () => {
    setErrorMsg('');
    if (!response.trim()) {
      setErrorMsg('Debe ingresar una respuesta oficial.');
      return;
    }
    try {
      await resolveComplaint({ trackingCode: trackingCode!, adminResponse: response }).unwrap();
      setSuccessMsg(true);
    } catch {
      setErrorMsg('Error al resolver el reclamo.');
    }
  };

  if (isLoading) return <AdminLayout><div className="p-8">Cargando reclamo...</div></AdminLayout>;
  if (isError || !complaint) return <AdminLayout><div className="p-8 text-error">Error al cargar el reclamo o no existe.</div></AdminLayout>;

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto">
        <Link to="/admin/reclamos" className="inline-flex items-center gap-2 text-secondary hover:text-primary transition-colors font-headline text-sm font-bold tracking-widest uppercase mb-6">
          <span className="material-symbols-outlined text-lg">arrow_back</span>
          Volver a Reclamos
        </Link>
        
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4 sm:gap-0 mb-8">
          <div className="w-full sm:w-auto">
            <h1 className="text-2xl sm:text-3xl font-headline font-bold text-primary mb-2 uppercase tracking-widest flex flex-wrap items-center gap-2 sm:gap-3">
              Reclamo #{complaint.trackingCode}
              <span className={`text-[10px] px-2 py-1 rounded whitespace-nowrap ${complaint.type === 'RECLAMO' ? 'bg-orange-100 text-orange-800' : 'bg-blue-100 text-blue-800'}`}>
                {complaint.type}
              </span>
            </h1>
            <p className="text-secondary text-sm">Registrado el {new Date(complaint.createdAt).toLocaleString()}</p>
          </div>
          <span className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full whitespace-nowrap self-start ${complaint.status === 'RESOLVED' ? 'bg-green-100 text-green-800 border border-green-200' : 'bg-yellow-100 text-yellow-800 border border-yellow-200'}`}>
            <span className="material-symbols-outlined text-sm">
              {complaint.status === 'RESOLVED' ? 'check_circle' : 'pending'}
            </span>
            {complaint.status === 'RESOLVED' ? 'RESUELTO' : 'PENDIENTE'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Datos del Cliente */}
          <div className="bg-white p-6 border border-outline-variant/30 rounded-lg shadow-sm">
            <h2 className="text-lg font-bold font-headline mb-4 uppercase text-primary border-b border-outline-variant/20 pb-2">Datos del Cliente</h2>
            <div className="space-y-3 text-sm">
              <p><span className="font-bold text-secondary">Nombre:</span> {complaint.consumerName}</p>
              <p><span className="font-bold text-secondary">{complaint.documentType}:</span> {complaint.documentNumber}</p>
              <p><span className="font-bold text-secondary">Email:</span> <a href={`mailto:${complaint.email}`} className="text-blue-600 hover:underline">{complaint.email}</a></p>
              <p><span className="font-bold text-secondary">Teléfono:</span> {complaint.phone}</p>
              <p><span className="font-bold text-secondary">Dirección:</span> {complaint.address}</p>
            </div>
          </div>

          {/* Datos del Bien Contratado */}
          <div className="bg-white p-6 border border-outline-variant/30 rounded-lg shadow-sm">
            <h2 className="text-lg font-bold font-headline mb-4 uppercase text-primary border-b border-outline-variant/20 pb-2">Bien Contratado</h2>
            <div className="space-y-3 text-sm">
              <p><span className="font-bold text-secondary">Tipo:</span> {complaint.contractedGoodType}</p>
              <p><span className="font-bold text-secondary">Monto Reclamado:</span> S/ {complaint.claimedAmount ? Number(complaint.claimedAmount).toFixed(2) : '0.00'}</p>
              <p><span className="font-bold text-secondary">Descripción:</span> {complaint.contractedGoodDescription}</p>
            </div>
          </div>
        </div>

        {/* Detalles del Reclamo */}
        <div className="bg-white p-6 border border-outline-variant/30 rounded-lg shadow-sm mb-8">
          <h2 className="text-lg font-bold font-headline mb-4 uppercase text-primary border-b border-outline-variant/20 pb-2">Detalle y Solicitud</h2>
          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-secondary text-xs uppercase tracking-widest mb-2">Detalle del {complaint.type.toLowerCase()}</h3>
              <p className="text-on-surface whitespace-pre-wrap bg-surface-container-lowest p-4 rounded border border-outline-variant/10 text-sm">{complaint.details}</p>
            </div>
            <div>
              <h3 className="font-bold text-secondary text-xs uppercase tracking-widest mb-2">Pedido del consumidor</h3>
              <p className="text-on-surface whitespace-pre-wrap bg-surface-container-lowest p-4 rounded border border-outline-variant/10 text-sm">{complaint.consumerRequest}</p>
            </div>
          </div>
        </div>

        {/* Resolución */}
        <div className="bg-zinc-900 text-white p-6 border border-zinc-800 rounded-lg shadow-sm mb-12">
          <h2 className="text-lg font-bold font-headline mb-4 uppercase text-zinc-100 border-b border-zinc-800 pb-2">Resolución Oficial</h2>
          
          {complaint.status === 'RESOLVED' ? (
            <div className="space-y-4">
              <div className="bg-zinc-800 p-4 rounded">
                <p className="whitespace-pre-wrap text-sm text-zinc-300">{complaint.adminResponse}</p>
              </div>
              <p className="text-xs text-zinc-500 text-right">
                Resuelto el: {complaint.resolvedAt ? new Date(complaint.resolvedAt).toLocaleString() : 'N/A'}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {successMsg && (
                <div className="bg-green-900/50 text-green-400 border border-green-800 p-4 rounded text-sm">
                  Reclamo resuelto correctamente. El cliente será notificado por los medios de contacto proporcionados.
                </div>
              )}
              {errorMsg && (
                <div className="bg-red-900/50 text-red-400 border border-red-800 p-4 rounded text-sm font-bold">
                  {errorMsg}
                </div>
              )}
              <p className="text-sm text-zinc-400 mb-2">Ingresa la respuesta oficial que dará solución a este caso. Esta respuesta quedará registrada en el sistema.</p>
              <textarea 
                rows={5}
                value={response}
                onChange={(e) => setResponse(e.target.value)}
                placeholder="Escribe la respuesta oficial aquí..."
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-4 text-sm text-zinc-300 focus:ring-1 focus:ring-white focus:border-white transition-all resize-none"
              ></textarea>
              <div className="flex justify-end">
                <button 
                  onClick={handleResolve}
                  disabled={isResolving}
                  className="bg-white text-black hover:bg-zinc-200 px-8 py-3 rounded text-xs font-bold tracking-widest uppercase transition-colors disabled:opacity-50"
                >
                  {isResolving ? 'GUARDANDO...' : 'MARCAR COMO RESUELTO'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};
