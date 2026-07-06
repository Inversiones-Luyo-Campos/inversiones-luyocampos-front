import { useParams, Link } from 'react-router-dom';
import { AdminLayout } from '../../../shared/ui/AdminLayout';
import { useGetOrderByIdQuery, useUpdateOrderStatusMutation } from '../../../entities/sales/order/api/orderApi';
import type { OrderStatus } from '../../../entities/sales/order/model/types';

export const AdminOrderDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const orderId = Number(id);

  const { data: order, isLoading, isError } = useGetOrderByIdQuery(orderId, { skip: isNaN(orderId) });
  const [updateStatus, { isLoading: isUpdating }] = useUpdateOrderStatusMutation();

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="p-8 font-headline font-bold uppercase tracking-widest text-center mt-20">Cargando detalle del pedido...</div>
      </AdminLayout>
    );
  }

  if (isError || !order) {
    return (
      <AdminLayout>
        <div className="p-8 text-error font-headline font-bold uppercase tracking-widest text-center mt-20">Error al cargar el pedido o no existe.</div>
      </AdminLayout>
    );
  }

  const handleStatusUpdate = async (newStatus: OrderStatus) => {
    if (newStatus === order.status) return;
    try {
      await updateStatus({ id: orderId, status: newStatus }).unwrap();
      alert(`Estado actualizado a ${newStatus}`);
    } catch (error: unknown) {
      const errorData = (error as { data?: { message?: string } })?.data;
      alert(`Error al actualizar estado: ${errorData?.message || 'Error desconocido'}`);
    }
  };

  const dateObj = new Date(order.createdAt);
  const dateStr = dateObj.toLocaleDateString('es-PE', { day: '2-digit', month: 'long', year: 'numeric' });
  const timeStr = dateObj.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'PENDING': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'PAID': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'SHIPPED': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'DELIVERED': return 'bg-green-100 text-green-800 border-green-200';
      case 'CANCELLED': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <AdminLayout>
      <div className="mb-8 flex justify-between items-start">
        <div>
          <Link to="/admin/pedidos" className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary hover:text-primary mb-4 flex items-center gap-1 transition-colors">
            <span className="material-symbols-outlined text-[14px]">arrow_back</span>
            VOLVER A PEDIDOS
          </Link>
          <h2 className="text-3xl font-headline font-bold text-black uppercase tracking-tighter mb-2 flex items-center gap-4">
            PEDIDO #{order.id.toString().padStart(5, '0')}
            <span className={`text-[11px] px-3 py-1 border tracking-widest ${getStatusColor(order.status)}`}>
              {order.status}
            </span>
          </h2>
          <p className="text-xs font-headline text-secondary uppercase tracking-widest">
            REALIZADO EL {dateStr} A LAS {timeStr}
          </p>
        </div>

        {/* Action Panel for Status */}
        <div className="bg-white p-4 border border-outline-variant shadow-sm flex items-center gap-4">
          <label className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary">
            ACTUALIZAR ESTADO:
          </label>
          <div className="flex gap-2">
            {(['PENDING', 'PAID', 'SHIPPED', 'DELIVERED', 'CANCELLED'] as OrderStatus[]).map((st) => (
              <button
                key={st}
                onClick={() => handleStatusUpdate(st)}
                disabled={isUpdating || order.status === st}
                className={`px-3 py-2 text-[10px] font-headline font-bold tracking-widest uppercase transition-colors border
                  ${order.status === st 
                    ? 'bg-black text-white border-black cursor-default' 
                    : 'bg-white text-secondary border-outline hover:bg-surface-container disabled:opacity-50'}`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Customer & Shipping Info */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white p-6 border border-outline-variant shadow-sm">
            <h3 className="font-headline font-bold text-sm tracking-widest uppercase border-b border-outline-variant/50 pb-3 mb-4">
              DATOS DEL CLIENTE
            </h3>
            <div className="space-y-4">
              <div>
                <p className="text-[10px] font-bold tracking-widest uppercase text-secondary mb-1">NOMBRE</p>
                <p className="text-sm font-headline font-medium uppercase">
                  {order.user ? `${order.user.firstName || ''} ${order.user.lastName || ''}`.trim() || 'Sin Nombre' : 'Usuario Eliminado'}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold tracking-widest uppercase text-secondary mb-1">CORREO ELECTRÓNICO</p>
                <p className="text-sm text-primary">{order.user?.email || 'N/A'}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold tracking-widest uppercase text-secondary mb-1">ID DE USUARIO</p>
                <p className="text-sm font-headline font-medium">#{order.userId}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 border border-outline-variant shadow-sm">
            <h3 className="font-headline font-bold text-sm tracking-widest uppercase border-b border-outline-variant/50 pb-3 mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">local_shipping</span>
              DIRECCIÓN DE ENVÍO
            </h3>
            <p className="text-sm font-body leading-relaxed text-secondary uppercase">
              {order.shippingAddress || 'No se proporcionó dirección de envío para este pedido.'}
            </p>
          </div>
        </div>

        {/* Right Column: Order Items & Total */}
        <div className="lg:col-span-2">
          <div className="bg-white border border-outline-variant shadow-sm">
            <div className="p-6 border-b border-outline-variant/50">
              <h3 className="font-headline font-bold text-sm tracking-widest uppercase flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
                ARTÍCULOS COMPRADOS
              </h3>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-surface-container-lowest text-[10px] font-headline font-bold uppercase tracking-widest text-secondary border-b border-outline-variant/50">
                  <tr>
                    <th className="px-6 py-4">PRODUCTO (SKU)</th>
                    <th className="px-6 py-4 text-center">PRECIO UNITARIO</th>
                    <th className="px-6 py-4 text-center">CANTIDAD</th>
                    <th className="px-6 py-4 text-right">SUBTOTAL</th>
                  </tr>
                </thead>
                <tbody>
                  {order.items && order.items.length > 0 ? (
                    order.items.map((item) => (
                      <tr key={item.id} className="border-b border-outline-variant/30">
                        <td className="px-6 py-4">
                          <p className="font-headline font-bold text-xs uppercase">{item.variantSku}</p>
                          <p className="text-[10px] text-secondary tracking-widest uppercase mt-1">ID PROD: {item.productId}</p>
                        </td>
                        <td className="px-6 py-4 text-center font-headline font-medium text-xs">S/ {item.unitPrice.toFixed(2)}</td>
                        <td className="px-6 py-4 text-center font-headline font-bold text-xs">{item.quantity}</td>
                        <td className="px-6 py-4 text-right font-headline font-bold text-xs">S/ {(item.unitPrice * item.quantity).toFixed(2)}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="px-6 py-8 text-center text-secondary text-xs uppercase tracking-widest">
                        No hay detalles de artículos disponibles.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="p-6 bg-surface-container-lowest flex justify-end">
              <div className="w-64 space-y-4">
                <div className="flex justify-between items-center text-xs font-headline tracking-widest text-secondary">
                  <span>SUBTOTAL</span>
                  <span>S/ {order.totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-xs font-headline tracking-widest text-secondary">
                  <span>ENVÍO</span>
                  <span>S/ 0.00</span>
                </div>
                <div className="border-t border-outline-variant/50 pt-4 flex justify-between items-center text-sm font-headline font-bold">
                  <span>TOTAL A PAGAR</span>
                  <span className="text-xl">S/ {order.totalAmount.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
