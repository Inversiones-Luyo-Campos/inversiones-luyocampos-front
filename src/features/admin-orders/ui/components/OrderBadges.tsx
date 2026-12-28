import type {
  OrderSource,
  OrderStatus,
} from '../../../../entities/sales/order/model/types';
import {
  ORDER_SOURCE_MAPPER,
  ORDER_STATUS_MAPPER,
} from '../../../../entities/sales/order/model/constants';

export const OrderStatusBadge = ({ status }: { status: OrderStatus }) => {
  const text = (ORDER_STATUS_MAPPER[status] || status).toUpperCase();
  const colors: Record<OrderStatus, string> = {
    PENDING: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    PAID: 'bg-blue-100 text-blue-800 border-blue-200',
    SHIPPED: 'bg-purple-100 text-purple-800 border-purple-200',
    DELIVERED: 'bg-green-100 text-green-800 border-green-200',
    CANCELLED: 'bg-red-100 text-red-800 border-red-200',
    RETURN_REQUESTED: 'bg-orange-100 text-orange-800 border-orange-200',
    REFUNDED: 'bg-gray-200 text-gray-800 border-gray-300',
  };

  return (
    <span
      className={`px-2 py-1 text-[10px] font-bold tracking-widest border ${
        colors[status] || 'bg-gray-100 text-gray-800 border-gray-200'
      }`}
    >
      {text}
    </span>
  );
};

export const OrderSourceBadge = ({ source }: { source?: OrderSource }) => {
  const resolved: OrderSource = source || 'WEB';
  const label = ORDER_SOURCE_MAPPER[resolved].toUpperCase();

  if (resolved === 'MANUAL') {
    return (
      <span className="bg-zinc-900 text-white px-2 py-0.5 text-[9px] font-bold tracking-widest">
        {label}
      </span>
    );
  }
  if (resolved === 'HISTORICAL_EXCEL') {
    return (
      <span className="bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 text-[9px] font-bold tracking-widest">
        {label}
      </span>
    );
  }
  return (
    <span className="bg-sky-50 text-sky-800 border border-sky-200 px-2 py-0.5 text-[9px] font-bold tracking-widest">
      {label}
    </span>
  );
};
