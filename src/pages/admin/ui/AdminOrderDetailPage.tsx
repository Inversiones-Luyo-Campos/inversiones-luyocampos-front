import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AdminLayout } from '../../../shared/ui/AdminLayout';
import { useGetOrderByIdQuery, useUpdateOrderStatusMutation, useRefundOrderMutation } from '../../../entities/sales/order/api/orderApi';
import type { OrderStatus } from '../../../entities/sales/order/model/types';

export const AdminOrderDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const orderId = Number(id);

  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [refundStatus, setRefundStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [refundMessage, setRefundMessage] = useState('');
  
  const [toastMessage, setToastMessage] = useState<{ text: string, type: 'success' | 'error' } | null>(null);

  const showToast = (text: string, type: 'success' | 'error') => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 4000);
  };

  const { data: order, isLoading, isError } = useGetOrderByIdQuery(orderId, { skip: isNaN(orderId) });
  const [updateStatus, { isLoading: isUpdating }] = useUpdateOrderStatusMutation();
  const [refundOrder, { isLoading: isRefunding }] = useRefundOrderMutation();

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
      showToast(`Estado actualizado a ${getStatusText(newStatus)}`, 'success');
    } catch (error: unknown) {
      const errorData = (error as { data?: { message?: string } })?.data;
      showToast(errorData?.message || 'Error desconocido al actualizar estado', 'error');
    }
  };

  const handleRefund = async () => {
    try {
      await refundOrder(orderId).unwrap();
      setRefundStatus('success');
      setRefundMessage('El reembolso de este pedido se ha enviado y procesado exitosamente en Stripe.');
    } catch (error: unknown) {
      const errorData = (error as { data?: { message?: string } })?.data;
      setRefundStatus('error');
      setRefundMessage(errorData?.message || 'Error desconocido al conectar con Stripe.');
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
      case 'RETURN_REQUESTED': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'REFUNDED': return 'bg-gray-200 text-gray-800 border-gray-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusText = (status: OrderStatus) => {
    switch (status) {
      case 'PENDING': return 'PENDIENTE';
      case 'PAID': return 'PAGADO';
      case 'SHIPPED': return 'ENVIADO';
      case 'DELIVERED': return 'ENTREGADO';
      case 'CANCELLED': return 'CANCELADO';
      case 'RETURN_REQUESTED': return 'DEV. SOLICITADA';
      case 'REFUNDED': return 'REEMBOLSADO';
      default: return status;
    }
  };

  const getAllowedTransitions = (currentStatus: OrderStatus): OrderStatus[] => {
    switch (currentStatus) {
      case 'PENDING': return ['PAID', 'CANCELLED'];
      case 'PAID': return ['SHIPPED', 'REFUNDED'];
      case 'SHIPPED': return ['DELIVERED', 'RETURN_REQUESTED', 'REFUNDED'];
      case 'DELIVERED': return ['RETURN_REQUESTED'];
      case 'RETURN_REQUESTED': return ['REFUNDED', 'DELIVERED'];
      case 'CANCELLED': 
      case 'REFUNDED': return [];
      default: return [];
    }
  };

  return (
    <AdminLayout>
      <div className="mb-8 flex flex-col xl:flex-row justify-between items-start gap-4">
        <div>
          <Link to="/admin/pedidos" className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary hover:text-primary mb-4 flex items-center gap-1 transition-colors">
            <span className="material-symbols-outlined text-[14px]">arrow_back</span>
            VOLVER A PEDIDOS
          </Link>
          <h2 className="text-3xl font-headline font-bold text-black uppercase tracking-tighter mb-2 flex items-center gap-4">
            PEDIDO #{order.id.toString().padStart(5, '0')}
            <span className={`text-[11px] px-3 py-1 border tracking-widest ${getStatusColor(order.status)}`}>
              {getStatusText(order.status)}
            </span>
          </h2>
          <p className="text-xs font-headline text-secondary uppercase tracking-widest">
            REALIZADO EL {dateStr} A LAS {timeStr}
          </p>
        </div>

        {/* Action Panel for Status */}
        <div className="bg-white p-4 border border-outline-variant shadow-sm flex flex-col md:flex-row items-start md:items-center gap-4 w-full xl:w-auto">
          <label className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary whitespace-nowrap">
            ACTUALIZAR ESTADO:
          </label>
          <div className="flex flex-wrap gap-2">
            {getAllowedTransitions(order.status).map((st) => (
              <button
                key={st}
                onClick={() => handleStatusUpdate(st)}
                disabled={isUpdating}
                className="px-3 py-2 text-[10px] font-headline font-bold tracking-widest uppercase transition-colors border bg-white text-secondary border-outline hover:bg-surface-container disabled:opacity-50"
              >
                {getStatusText(st)}
              </button>
            ))}
          </div>
          {order.status === 'PAID' && (
            <div className="border-t md:border-t-0 md:border-l border-outline-variant pt-4 md:pt-0 md:pl-4 mt-2 md:mt-0 md:ml-2 w-full md:w-auto">
              <button
                onClick={() => setIsConfirmModalOpen(true)}
                disabled={isRefunding}
                className="bg-red-600 text-white px-4 py-2 text-[10px] font-headline font-bold tracking-widest uppercase transition-colors hover:bg-red-700 disabled:opacity-50 flex items-center gap-2 shadow-sm"
              >
                <span className="material-symbols-outlined text-[14px]">undo</span>
                {isRefunding ? 'PROCESANDO...' : 'PROCESAR REEMBOLSO (STRIPE)'}
              </button>
            </div>
          )}
        </div>
      </div>

      {isConfirmModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-white p-8 shadow-2xl max-w-md w-full border border-outline-variant">
            {refundStatus === 'idle' ? (
              <>
                <div className="flex items-center gap-4 text-red-600 mb-4">
                  <span className="material-symbols-outlined text-4xl">warning</span>
                  <h3 className="font-headline font-bold text-lg tracking-widest uppercase text-black">CONFIRMAR REEMBOLSO</h3>
                </div>
                <p className="text-secondary text-sm leading-relaxed mb-8">
                  ¿Estás completamente seguro de que deseas reembolsar este pedido? Esta acción enviará una orden de devolución de dinero directamente a Stripe y <strong>es irreversible</strong>.
                </p>
                <div className="flex justify-end gap-4">
                  <button
                    onClick={() => setIsConfirmModalOpen(false)}
                    className="px-6 py-3 border border-outline text-xs font-bold tracking-widest uppercase hover:bg-surface-container transition-colors"
                  >
                    CANCELAR
                  </button>
                  <button
                    onClick={handleRefund}
                    disabled={isRefunding}
                    className="px-6 py-3 bg-red-600 text-white text-xs font-bold tracking-widest uppercase hover:bg-red-700 transition-colors disabled:opacity-50"
                  >
                    {isRefunding ? 'PROCESANDO...' : 'SÍ, REEMBOLSAR'}
                  </button>
                </div>
              </>
            ) : refundStatus === 'success' ? (
              <>
                <div className="flex items-center gap-4 text-green-600 mb-4">
                  <span className="material-symbols-outlined text-4xl">check_circle</span>
                  <h3 className="font-headline font-bold text-lg tracking-widest uppercase text-black">REEMBOLSO EXITOSO</h3>
                </div>
                <p className="text-secondary text-sm leading-relaxed mb-8">
                  {refundMessage}
                </p>
                <div className="flex justify-end">
                  <button
                    onClick={() => {
                      setIsConfirmModalOpen(false);
                      setRefundStatus('idle');
                    }}
                    className="px-6 py-3 bg-black text-white text-xs font-bold tracking-widest uppercase hover:bg-gray-800 transition-colors"
                  >
                    ACEPTAR
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-4 text-red-600 mb-4">
                  <span className="material-symbols-outlined text-4xl">error</span>
                  <h3 className="font-headline font-bold text-lg tracking-widest uppercase text-black">ERROR AL REEMBOLSAR</h3>
                </div>
                <p className="text-secondary text-sm leading-relaxed mb-8">
                  {refundMessage}
                </p>
                <div className="flex justify-end gap-4">
                  <button
                    onClick={() => {
                      setIsConfirmModalOpen(false);
                      setRefundStatus('idle');
                    }}
                    className="px-6 py-3 border border-outline text-xs font-bold tracking-widest uppercase hover:bg-surface-container transition-colors"
                  >
                    CERRAR
                  </button>
                  <button
                    onClick={() => setRefundStatus('idle')}
                    className="px-6 py-3 bg-black text-white text-xs font-bold tracking-widest uppercase hover:bg-gray-800 transition-colors"
                  >
                    REINTENTAR
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-[200] animate-fade-in-up">
          <div className={`px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 font-headline font-bold uppercase tracking-widest text-[11px] ${
            toastMessage.type === 'success' ? 'bg-black text-white' : 'bg-red-600 text-white'
          }`}>
            <span className="material-symbols-outlined text-[16px]">
              {toastMessage.type === 'success' ? 'check_circle' : 'error'}
            </span>
            {toastMessage.text}
          </div>
        </div>
      )}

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
              {(() => {
                if (!order.shippingAddress) return 'No se proporcionó dirección de envío para este pedido.';
                try {
                  const parsed = JSON.parse(order.shippingAddress);
                  const { line1, line2, city, state, postal_code, country } = parsed;
                  const parts = [line1, line2, city, state, postal_code, country].filter(Boolean);
                  return parts.length > 0 ? parts.join(', ') : order.shippingAddress;
                } catch {
                  return order.shippingAddress;
                }
              })()}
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
