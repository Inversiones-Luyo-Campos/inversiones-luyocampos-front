import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useGetOrdersQuery } from '../../../entities/sales/order/api/orderApi';
import type {
  OrderSource,
  OrderStatus,
} from '../../../entities/sales/order/model/types';
import {
  OrderSourceBadge,
  OrderStatusBadge,
} from './components/OrderBadges';
import { resolveOrderCustomerName } from '../lib/orderHelpers';
import { OrdersFilterBar } from './components/OrdersFilterBar';

export const OrdersTable = () => {
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<OrderStatus | ''>('');
  const [sourceFilter, setSourceFilter] = useState<OrderSource | ''>('');
  const [onlyBalanceDue, setOnlyBalanceDue] = useState(false);
  const [orderIdSearch, setOrderIdSearch] = useState('');
  const [customerSearch, setCustomerSearch] = useState('');

  const { data, isLoading, isError } = useGetOrdersQuery({
    page,
    limit: 12,
    ...(statusFilter ? { status: statusFilter } : {}),
    ...(sourceFilter ? { source: sourceFilter } : {}),
    ...(onlyBalanceDue ? { hasBalanceDue: true } : {}),
    ...(orderIdSearch ? { orderId: orderIdSearch } : {}),
    ...(customerSearch.trim() ? { search: customerSearch.trim() } : {}),
  });

  const orders = data?.items || [];
  const meta = data
    ? {
        totalPages: data.totalPages || 1,
        currentPage: data.page || 1,
        totalItems: data.total || 0,
      }
    : null;

  if (isLoading) {
    return (
      <div className="p-8 font-headline font-bold uppercase tracking-widest">
        Cargando pedidos...
      </div>
    );
  }
  if (isError) {
    return (
      <div className="p-8 text-error font-headline font-bold uppercase tracking-widest">
        Error al cargar pedidos.
      </div>
    );
  }

  return (
    <div className="bg-white shadow-sm border border-outline-variant">
      <OrdersFilterBar
        statusFilter={statusFilter}
        onStatusChange={(val) => {
          setStatusFilter(val);
          setPage(1);
        }}
        sourceFilter={sourceFilter}
        onSourceChange={(val) => {
          setSourceFilter(val);
          setPage(1);
        }}
        onlyBalanceDue={onlyBalanceDue}
        onBalanceDueChange={(checked) => {
          setOnlyBalanceDue(checked);
          setPage(1);
        }}
        customerSearch={customerSearch}
        onCustomerSearchChange={(val) => {
          setCustomerSearch(val);
          setPage(1);
        }}
        orderIdSearch={orderIdSearch}
        onOrderIdSearchChange={(val) => {
          setOrderIdSearch(val);
          setPage(1);
        }}
      />

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-surface-container-lowest text-[10px] font-headline font-bold uppercase tracking-widest text-secondary border-b border-outline-variant/50">
            <tr>
              <th className="px-6 py-4">ID PEDIDO</th>
              <th className="px-6 py-4">FECHA</th>
              <th className="px-6 py-4">CLIENTE / CANAL</th>
              <th className="px-6 py-4">TOTAL</th>
              <th className="px-6 py-4">SALDO / TIPO</th>
              <th className="px-6 py-4">ESTADO</th>
              <th className="px-6 py-4 text-right">ACCIONES</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-6 py-8 text-center text-secondary font-headline font-medium uppercase text-sm"
                >
                  No se encontraron pedidos con esos filtros.
                </td>
              </tr>
            ) : (
              orders.map((order) => {
                const dateObj = new Date(order.createdAt);
                const dateStr = dateObj.toLocaleDateString('es-PE', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                });
                const timeStr = dateObj.toLocaleTimeString('es-PE', {
                  hour: '2-digit',
                  minute: '2-digit',
                });
                const customerName = resolveOrderCustomerName(order);
                const balance = Number(order.balanceDue ?? 0);
                const isGiftOrder =
                  order.paymentMethod === 'CORTESIA_REGALO' ||
                  (Number(order.totalAmount) === 0 &&
                    Boolean(order.items?.some((i) => i.isGift)));

                return (
                  <tr
                    key={order.id}
                    className="border-b border-outline-variant/30 hover:bg-surface-container-lowest/50 transition-colors"
                  >
                    <td className="px-6 py-4 font-headline font-bold text-xs uppercase">
                      #{order.id.toString().padStart(5, '0')}
                    </td>
                    <td className="px-6 py-4 font-headline font-medium text-xs text-secondary uppercase">
                      {dateStr}{' '}
                      <span className="text-[10px] ml-1 opacity-70">
                        {timeStr}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col items-start gap-1">
                        <span className="font-headline font-bold text-xs uppercase">
                          {customerName}
                        </span>
                        <div className="flex items-center gap-2">
                          <OrderSourceBadge source={order.source} />
                          {order.customerPhone && (
                            <span className="text-[10px] text-secondary font-mono">
                              {order.customerPhone}
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-headline font-bold text-xs">
                      S/ {Number(order.totalAmount).toFixed(2)}
                    </td>
                    <td className="px-6 py-4 font-headline font-bold text-xs">
                      {isGiftOrder ? (
                        <span className="text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 text-[10px] tracking-widest uppercase">
                          REGALO / CORTESÍA
                        </span>
                      ) : balance > 0 ? (
                        <span className="text-red-600 bg-red-50 border border-red-200 px-2 py-0.5 text-[11px]">
                          DEBE S/ {balance.toFixed(2)}
                        </span>
                      ) : (
                        <span className="text-green-700 text-[10px] tracking-widest uppercase">
                          SALDO S/ 0.00
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <OrderStatusBadge status={order.status} />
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

      {meta && meta.totalPages > 1 && (
        <div className="flex items-center justify-between p-4 border-t border-outline-variant/50 bg-surface-container-lowest">
          <div className="text-[10px] font-headline font-bold text-secondary tracking-widest uppercase">
            PÁGINA {meta.currentPage} DE {meta.totalPages} ({meta.totalItems}{' '}
            TOTAL)
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => page > 1 && setPage(page - 1)}
              disabled={page === 1}
              className="px-4 py-2 border border-outline-variant text-[10px] font-headline font-bold tracking-widest uppercase disabled:opacity-50 hover:bg-surface-container transition-colors"
            >
              ANTERIOR
            </button>
            <button
              onClick={() => page < meta.totalPages && setPage(page + 1)}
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
