import type { OrderSource, OrderStatus } from './types';

export const ORDER_STATUS_MAPPER: Record<OrderStatus, string> = {
  PENDING: 'Pendiente',
  PAID: 'Pagado',
  SHIPPED: 'Enviado',
  DELIVERED: 'Entregado',
  CANCELLED: 'Cancelado',
  RETURN_REQUESTED: 'Devol. Solicitada',
  REFUNDED: 'Reembolsado',
};

export const ORDER_SOURCE_MAPPER: Record<OrderSource, string> = {
  WEB: 'Tienda Web',
  MANUAL: 'Venta Manual',
  HISTORICAL_EXCEL: 'Historial Excel',
};
