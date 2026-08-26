import { OrderStatus } from './types';

export const ORDER_STATUS_MAPPER: Record<OrderStatus, string> = {
  PENDING: 'Pendiente',
  PAID: 'Pagado',
  SHIPPED: 'Enviado',
  DELIVERED: 'Entregado',
  CANCELLED: 'Cancelado',
  RETURN_REQUESTED: 'Devol. Solicitada',
  REFUNDED: 'Reembolsado'
};
