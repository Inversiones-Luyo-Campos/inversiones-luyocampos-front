import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { AdminLayout } from '../../../shared/ui/AdminLayout';
import {
  useGetOrderByIdQuery,
  useUpdateOrderStatusMutation,
} from '../../../entities/sales/order/api/orderApi';
import { dashboardApi } from '../../../entities/analytics/dashboard/api/dashboardApi';
import { customerApi } from '../../../entities/sales/customer/api/customerApi';
import type {
  OrderSource,
  OrderStatus,
} from '../../../entities/sales/order/model/types';
import {
  ORDER_SOURCE_MAPPER,
  ORDER_STATUS_MAPPER,
} from '../../../entities/sales/order/model/constants';
import { OrderStatusBadge } from '../../../features/admin-orders/ui/components/OrderBadges';
import { RegisterPaymentModal } from '../../../features/admin-orders/ui/components/RegisterPaymentModal';
import { EditManualOrderModal } from '../../../features/admin-orders/ui/components/EditManualOrderModal';
import { ConfirmStripeRefundModal } from '../../../features/admin-orders/ui/components/ConfirmStripeRefundModal';
import { OrderCustomerInfoPanel } from '../../../features/admin-orders/ui/components/OrderCustomerInfoPanel';
import { OrderItemsFinancialCard } from '../../../features/admin-orders/ui/components/OrderItemsFinancialCard';

export const AdminOrderDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const orderId = Number(id);
  const dispatch = useDispatch();

  const [isRefundModalOpen, setIsRefundModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<{
    text: string;
    type: 'success' | 'error';
  } | null>(null);

  const showToast = (text: string, type: 'success' | 'error') => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 4000);
  };

  const {
    data: order,
    isLoading,
    isError,
  } = useGetOrderByIdQuery(orderId, { skip: isNaN(orderId) });
  const [updateStatus, { isLoading: isUpdating }] =
    useUpdateOrderStatusMutation();

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="p-8 font-headline font-bold uppercase tracking-widest text-center mt-20">
          Cargando detalle del pedido...
        </div>
      </AdminLayout>
    );
  }

  if (isError || !order) {
    return (
      <AdminLayout>
        <div className="p-8 text-error font-headline font-bold uppercase tracking-widest text-center mt-20">
          Error al cargar el pedido o no existe.
        </div>
      </AdminLayout>
    );
  }

  const totalAmount = Number(order.totalAmount || 0);
  const balanceDue = Number(order.balanceDue ?? 0);
  const amountPaid =
    order.amountPaid !== undefined && order.amountPaid !== null
      ? Number(order.amountPaid)
      : Math.max(0, totalAmount - balanceDue);

  const source: OrderSource = order.source || 'WEB';
  const isManualOrHistorical =
    source === 'MANUAL' || source === 'HISTORICAL_EXCEL';
  const isStripeOrder =
    source === 'WEB' &&
    Boolean(order.paymentIntentId) &&
    !String(order.paymentIntentId).startsWith('HIST-');

  const getStatusText = (status: OrderStatus) =>
    (ORDER_STATUS_MAPPER[status] || status).toUpperCase();

  const getAllowedTransitions = (currentStatus: OrderStatus): OrderStatus[] => {
    switch (currentStatus) {
      case 'PENDING':
        return ['PAID', 'DELIVERED', 'CANCELLED'];
      case 'PAID':
        return isStripeOrder
          ? ['SHIPPED', 'DELIVERED', 'REFUNDED']
          : ['SHIPPED', 'DELIVERED'];
      case 'SHIPPED':
        return isStripeOrder
          ? ['DELIVERED', 'RETURN_REQUESTED', 'REFUNDED']
          : ['DELIVERED', 'RETURN_REQUESTED'];
      case 'DELIVERED':
        return ['RETURN_REQUESTED'];
      case 'RETURN_REQUESTED':
        return isStripeOrder ? ['REFUNDED', 'DELIVERED'] : ['DELIVERED'];
      default:
        return [];
    }
  };

  const handleStatusUpdate = async (newStatus: OrderStatus) => {
    if (newStatus === order.status) return;
    try {
      await updateStatus({ id: orderId, status: newStatus }).unwrap();
      dispatch(dashboardApi.util.invalidateTags(['Dashboard']));
      dispatch(customerApi.util.invalidateTags(['Customer']));
      showToast(`Estado actualizado a ${getStatusText(newStatus)}`, 'success');
    } catch (error: unknown) {
      const errorData = (
        error as { data?: { message?: string; error?: { message?: string } } }
      )?.data;
      showToast(
        errorData?.error?.message ||
          errorData?.message ||
          'Error desconocido al actualizar estado',
        'error',
      );
    }
  };

  const dateObj = new Date(order.createdAt);
  const dateStr = dateObj.toLocaleDateString('es-PE', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
  const timeStr = dateObj.toLocaleTimeString('es-PE', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const transitions = getAllowedTransitions(order.status);

  return (
    <AdminLayout>
      <div className="mb-8 flex flex-col xl:flex-row justify-between items-start gap-4">
        <div>
          <Link
            to="/admin/pedidos"
            className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary hover:text-primary mb-4 flex items-center gap-1 transition-colors"
          >
            <span className="material-symbols-outlined text-[14px]">
              arrow_back
            </span>
            VOLVER A PEDIDOS
          </Link>
          <h2 className="text-3xl font-headline font-bold text-black uppercase tracking-tighter mb-2 flex flex-wrap items-center gap-3">
            PEDIDO #{order.id.toString().padStart(5, '0')}
            <OrderStatusBadge status={order.status} />
            <span className="text-[10px] px-2.5 py-1 bg-zinc-900 text-white tracking-widest">
              {ORDER_SOURCE_MAPPER[source].toUpperCase()}
            </span>
          </h2>
          <p className="text-xs font-headline text-secondary uppercase tracking-widest">
            REGISTRADO EL {dateStr} A LAS {timeStr}
          </p>
        </div>

        <div className="bg-white p-4 border border-outline-variant shadow-sm flex flex-col md:flex-row items-start md:items-center gap-4 w-full xl:w-auto">
          {isManualOrHistorical && (
            <button
              type="button"
              onClick={() => setIsEditModalOpen(true)}
              className="bg-black text-white px-4 py-2 text-[10px] font-headline font-bold tracking-widest uppercase transition-colors hover:bg-black/85 flex items-center gap-2 shadow-sm"
            >
              <span className="material-symbols-outlined text-[15px]">edit</span>
              EDITAR VENTA
            </button>
          )}

          {balanceDue > 0 &&
            order.status !== 'CANCELLED' &&
            order.status !== 'REFUNDED' && (
              <button
                type="button"
                onClick={() => setIsPaymentModalOpen(true)}
                className="bg-green-700 text-white px-4 py-2 text-[10px] font-headline font-bold tracking-widest uppercase transition-colors hover:bg-green-800 flex items-center gap-2 shadow-sm"
              >
                <span className="material-symbols-outlined text-[15px]">
                  payments
                </span>
                REGISTRAR ABONO (DEBE S/ {balanceDue.toFixed(2)})
              </button>
            )}

          {transitions.length > 0 && (
            <>
              <label className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary whitespace-nowrap">
                ACTUALIZAR ESTADO:
              </label>
              <div className="flex flex-wrap gap-2">
                {transitions.map((st) => (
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
            </>
          )}

          {order.status === 'PAID' && isStripeOrder && (
            <div className="border-t md:border-t-0 md:border-l border-outline-variant pt-4 md:pt-0 md:pl-4 mt-2 md:mt-0 md:ml-2 w-full md:w-auto">
              <button
                onClick={() => setIsRefundModalOpen(true)}
                className="bg-red-600 text-white px-4 py-2 text-[10px] font-headline font-bold tracking-widest uppercase transition-colors hover:bg-red-700 flex items-center gap-2 shadow-sm"
              >
                <span className="material-symbols-outlined text-[14px]">
                  undo
                </span>
                PROCESAR REEMBOLSO (STRIPE)
              </button>
            </div>
          )}
        </div>
      </div>

      {isEditModalOpen && isManualOrHistorical && (
        <EditManualOrderModal
          order={order}
          totalAmount={totalAmount}
          amountPaid={amountPaid}
          onClose={() => setIsEditModalOpen(false)}
          onToast={showToast}
        />
      )}

      {isPaymentModalOpen && (
        <RegisterPaymentModal
          orderId={orderId}
          balanceDue={balanceDue}
          defaultPaymentMethod={order.paymentMethod}
          currentStatus={order.status}
          onClose={() => setIsPaymentModalOpen(false)}
          onToast={showToast}
        />
      )}

      {isRefundModalOpen && (
        <ConfirmStripeRefundModal
          orderId={orderId}
          onClose={() => setIsRefundModalOpen(false)}
        />
      )}

      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-[200] animate-fade-in-up">
          <div
            className={`px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 font-headline font-bold uppercase tracking-widest text-[11px] ${
              toastMessage.type === 'success'
                ? 'bg-black text-white'
                : 'bg-red-600 text-white'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">
              {toastMessage.type === 'success' ? 'check_circle' : 'error'}
            </span>
            {toastMessage.text}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <OrderCustomerInfoPanel order={order} />
        </div>
        <div className="lg:col-span-2">
          <OrderItemsFinancialCard
            order={order}
            totalAmount={totalAmount}
            amountPaid={amountPaid}
            balanceDue={balanceDue}
          />
        </div>
      </div>
    </AdminLayout>
  );
};
