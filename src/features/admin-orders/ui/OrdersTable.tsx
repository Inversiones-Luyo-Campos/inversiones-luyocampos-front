import { useState } from 'react';
import { useGetOrdersQuery } from '../../../entities/sales/order/api/orderApi';
import type { OrderStatus } from '../../../entities/sales/order/model/types';
import { ORDER_STATUS_MAPPER } from '../../../entities/sales/order/model/constants';
import { Link } from 'react-router-dom';

export const OrdersTable = () => {
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<OrderStatus | ''>('');
  const [orderIdSearch, setOrderIdSearch] = useState('');
  
  const { data, isLoading, isError } = useGetOrdersQuery({ 
    page, 
    limit: 10,
    ...(statusFilter ? { status: statusFilter } : {}),
    ...(orderIdSearch ? { orderId: orderIdSearch } : {})
  });

  const orders = data?.items || [];
  const meta = data ? { 
    totalPages: data.totalPages || 1, 
    currentPage: data.page || 1, 
    totalItems: data.total || 0 
  } : null;

  const handleNextPage = () => {
    if (meta && page < meta.totalPages) setPage(page + 1);
  };

  const handlePrevPage = () => {
    if (page > 1) setPage(page - 1);
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setStatusFilter(e.target.value as OrderStatus | '');
    setPage(1);
  };

  const getStatusBadge = (status: OrderStatus) => {
    const text = (ORDER_STATUS_MAPPER[status] || status).toUpperCase();
    switch (status) {
      case 'PENDING': return <span className="bg-yellow-100 text-yellow-800 px-2 py-1 text-[10px] font-bold tracking-widest">{text}</span>;
      case 'PAID': return <span className="bg-blue-100 text-blue-800 px-2 py-1 text-[10px] font-bold tracking-widest">{text}</span>;
      case 'SHIPPED': return <span className="bg-purple-100 text-purple-800 px-2 py-1 text-[10px] font-bold tracking-widest">{text}</span>;
      case 'DELIVERED': return <span className="bg-green-100 text-green-800 px-2 py-1 text-[10px] font-bold tracking-widest">{text}</span>;
      case 'CANCELLED': return <span className="bg-red-100 text-red-800 px-2 py-1 text-[10px] font-bold tracking-widest">{text}</span>;
      case 'RETURN_REQUESTED': return <span className="bg-orange-100 text-orange-800 px-2 py-1 text-[10px] font-bold tracking-widest">{text}</span>;
      case 'REFUNDED': return <span className="bg-gray-200 text-gray-800 px-2 py-1 text-[10px] font-bold tracking-widest">{text}</span>;
      default: return <span className="bg-gray-100 text-gray-800 px-2 py-1 text-[10px] font-bold tracking-widest">{text}</span>;
    }
  };

  if (isLoading) return <div className="p-8 font-headline font-bold uppercase tracking-widest">Cargando pedidos...</div>;
  if (isError) return <div className="p-8 text-error font-headline font-bold uppercase tracking-widest">Error al cargar pedidos.</div>;

  return (
    <div className="bg-white shadow-sm border border-outline-variant">
      {/* Table Header Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center p-4 border-b border-outline-variant/50 bg-surface-container-lowest gap-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 w-full md:w-auto">
          <label className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary">
            FILTRAR POR ESTADO:
          </label>
          <select 
            value={statusFilter} 
            onChange={handleStatusChange}
            className="border border-outline-variant bg-white text-xs px-3 py-2 uppercase font-headline outline-none"
          >
            <option value="">TODOS</option>
            <option value="PENDING">PENDIENTES</option>
            <option value="PAID">PAGADOS</option>
            <option value="SHIPPED">ENVIADOS</option>
            <option value="DELIVERED">ENTREGADOS</option>
            <option value="CANCELLED">CANCELADOS</option>
            <option value="RETURN_REQUESTED">DEV. SOLICITADAS</option>
            <option value="REFUNDED">REEMBOLSADOS</option>
          </select>
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 w-full md:w-auto">
          <label className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary">
            BUSCAR PEDIDO:
          </label>
          <input 
            type="text"
            placeholder="Ej. 15"
            value={orderIdSearch}
            onChange={(e) => {
              setOrderIdSearch(e.target.value);
              setPage(1);
            }}
            className="border border-outline-variant bg-white text-xs px-3 py-2 outline-none w-32 focus:border-primary"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-surface-container-lowest text-[10px] font-headline font-bold uppercase tracking-widest text-secondary border-b border-outline-variant/50">
            <tr>
              <th className="px-6 py-4">ID PEDIDO</th>
              <th className="px-6 py-4">FECHA</th>
              <th className="px-6 py-4">CLIENTE</th>
              <th className="px-6 py-4">TOTAL</th>
              <th className="px-6 py-4">ESTADO</th>
              <th className="px-6 py-4 text-right">ACCIONES</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-secondary font-headline font-medium uppercase text-sm">
                  No se encontraron pedidos.
                </td>
              </tr>
            ) : (
              orders.map((order) => {
                const dateObj = new Date(order.createdAt);
                const dateStr = dateObj.toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' });
                const timeStr = dateObj.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });
                const customerName = order.user ? `${order.user.firstName || ''} ${order.user.lastName || ''}`.trim() || order.user.email : 'Usuario Desconocido';
                
                return (
                  <tr key={order.id} className="border-b border-outline-variant/30 hover:bg-surface-container-lowest/50 transition-colors">
                    <td className="px-6 py-4 font-headline font-bold text-xs uppercase">#{order.id.toString().padStart(5, '0')}</td>
                    <td className="px-6 py-4 font-headline font-medium text-xs text-secondary uppercase">
                      {dateStr} <span className="text-[10px] ml-1 opacity-70">{timeStr}</span>
                    </td>
                    <td className="px-6 py-4 font-headline font-medium text-xs uppercase">{customerName}</td>
                    <td className="px-6 py-4 font-headline font-bold text-xs">S/ {order.totalAmount.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      {getStatusBadge(order.status)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link 
                        to={`/admin/pedidos/${order.id}`}
                        className="whitespace-nowrap text-[10px] font-headline font-bold tracking-widest uppercase border border-outline px-4 py-2 hover:bg-black hover:text-white transition-colors"
                      >
                        VER DETALLE
                      </Link>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {meta && meta.totalPages > 1 && (
        <div className="flex items-center justify-between p-4 border-t border-outline-variant/50 bg-surface-container-lowest">
          <div className="text-[10px] font-headline font-bold text-secondary tracking-widest uppercase">
            PÁGINA {meta.currentPage} DE {meta.totalPages} ({meta.totalItems} TOTAL)
          </div>
          <div className="flex gap-2">
            <button 
              onClick={handlePrevPage} 
              disabled={page === 1}
              className="px-4 py-2 border border-outline-variant text-[10px] font-headline font-bold tracking-widest uppercase disabled:opacity-50 hover:bg-surface-container transition-colors"
            >
              ANTERIOR
            </button>
            <button 
              onClick={handleNextPage} 
              disabled={page >= meta.totalPages}
              className="px-4 py-2 border border-outline-variant text-[10px] font-headline font-bold tracking-widest uppercase disabled:opacity-50 hover:bg-surface-container transition-colors"
            >
              SIGUIENTE
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
