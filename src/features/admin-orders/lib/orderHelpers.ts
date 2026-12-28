import type { Order } from '../../../entities/sales/order/model/types';

export function resolveOrderCustomerName(order: Order): string {
  if (order.customerName && order.customerName.trim()) {
    return order.customerName.trim();
  }
  if (order.user) {
    const full =
      `${order.user.firstName || ''} ${order.user.lastName || ''}`.trim();
    if (full) return full;
    if (
      order.user.email &&
      !order.user.email.endsWith('@clientes.luyocampos.local')
    ) {
      return order.user.email;
    }
  }
  return 'Cliente Mostrador';
}
