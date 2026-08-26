import { useGetDashboardStatsQuery } from '../../../entities/analytics/dashboard/api/dashboardApi';
import { Link } from 'react-router-dom';
import type { OrderStatus } from '../../../entities/sales/order/model/types';
import { ORDER_STATUS_MAPPER } from '../../../entities/sales/order/model/constants';

export const RecentOrders = () => {
  const { data: stats, isLoading, isError } = useGetDashboardStatsQuery();

  if (isLoading || isError || !stats) return null;

  return (
    <div className="bg-white border border-outline-variant shadow-sm">
      <div className="p-6 border-b border-outline-variant/50 flex justify-between items-center">
        <h3 className="font-headline font-bold text-sm tracking-widest uppercase flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">history</span>
          ÚLTIMOS PEDIDOS
        </h3>
        <Link to="/admin/pedidos" className="text-[10px] font-headline font-bold tracking-widest uppercase text-secondary hover:text-primary transition-colors border px-3 py-1">
          VER TODO
        </Link>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-surface-container-lowest text-[10px] font-headline font-bold uppercase tracking-widest text-secondary border-b border-outline-variant/50">
            <tr>
              <th className="px-6 py-4">ID</th>
              <th className="px-6 py-4">CLIENTE</th>
              <th className="px-6 py-4">FECHA</th>
              <th className="px-6 py-4">ESTADO</th>
              <th className="px-6 py-4 text-right">TOTAL</th>
            </tr>
          </thead>
          <tbody>
            {stats.recentOrders && stats.recentOrders.length > 0 ? (
              stats.recentOrders.map((order) => {
                const dateObj = new Date(order.createdAt);
                const dateStr = dateObj.toLocaleDateString('es-PE', { day: '2-digit', month: 'short' });
                const timeStr = dateObj.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });

                return (
                  <tr key={order.id} className="border-b border-outline-variant/30 hover:bg-surface-container-lowest/50 transition-colors">
                    <td className="px-6 py-4 font-headline font-bold text-xs uppercase">#{order.id}</td>
                    <td className="px-6 py-4 font-headline font-bold text-xs uppercase">{order.customerName || 'Usuario Desconocido'}</td>
                    <td className="px-6 py-4 font-headline font-medium text-xs text-secondary uppercase">
                      {dateStr} <span className="text-[10px] ml-1 opacity-70">{timeStr}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="bg-surface-container-highest px-2 py-1 text-[10px] font-bold tracking-widest uppercase">{(ORDER_STATUS_MAPPER[order.status as OrderStatus] || order.status).toUpperCase()}</span>
                    </td>
                    <td className="px-6 py-4 text-right font-headline font-bold text-xs">S/ {Number(order.totalAmount).toFixed(2)}</td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-secondary font-headline font-medium uppercase text-sm">
                  Aún no hay pedidos registrados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
