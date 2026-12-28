import type {
  Order,
  OrderSource,
} from '../../../../entities/sales/order/model/types';
import { resolveOrderCustomerName } from '../../lib/orderHelpers';

export const OrderCustomerInfoPanel = ({ order }: { order: Order }) => {
  const source: OrderSource = order.source || 'WEB';
  const resolvedCustomerName = resolveOrderCustomerName(order);
  const isInternalManualEmail = Boolean(
    order.user?.email?.endsWith('@clientes.luyocampos.local'),
  );

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 border border-outline-variant shadow-sm">
        <h3 className="font-headline font-bold text-sm tracking-widest uppercase border-b border-outline-variant/50 pb-3 mb-4">
          DATOS DEL CLIENTE
        </h3>
        <div className="space-y-4">
          <div>
            <p className="text-[10px] font-bold tracking-widest uppercase text-secondary mb-1">
              NOMBRE
            </p>
            <p className="text-sm font-headline font-medium uppercase">
              {resolvedCustomerName}
            </p>
          </div>
          {order.customerPhone && (
            <div>
              <p className="text-[10px] font-bold tracking-widest uppercase text-secondary mb-1">
                TELÉFONO / CELULAR
              </p>
              <p className="text-sm font-mono">{order.customerPhone}</p>
            </div>
          )}
          <div>
            <p className="text-[10px] font-bold tracking-widest uppercase text-secondary mb-1">
              CORREO ELECTRÓNICO
            </p>
            <p className="text-sm text-primary">
              {isInternalManualEmail
                ? 'Cliente Manual (Sin correo web)'
                : order.user?.email || 'No registrado'}
            </p>
          </div>
          {order.paymentMethod && (
            <div>
              <p className="text-[10px] font-bold tracking-widest uppercase text-secondary mb-1">
                MODALIDAD DE PAGO
              </p>
              <p className="text-xs font-headline font-bold uppercase">
                {order.paymentMethod}
              </p>
            </div>
          )}
          {order.userId && (
            <div>
              <p className="text-[10px] font-bold tracking-widest uppercase text-secondary mb-1">
                ID DE CLIENTE
              </p>
              <p className="text-sm font-headline font-medium">
                #{order.userId}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white p-6 border border-outline-variant shadow-sm">
        <h3 className="font-headline font-bold text-sm tracking-widest uppercase border-b border-outline-variant/50 pb-3 mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">
            local_shipping
          </span>
          DIRECCIÓN DE ENTREGA
        </h3>
        <p className="text-sm font-body leading-relaxed text-secondary uppercase">
          {(() => {
            if (!order.shippingAddress) {
              return source === 'WEB'
                ? 'No se proporcionó dirección de envío para este pedido.'
                : 'Venta presencial / entrega directa.';
            }
            try {
              const parsed = JSON.parse(order.shippingAddress);
              const { line1, line2, city, state, postal_code, country } = parsed;
              const parts = [
                line1,
                line2,
                city,
                state,
                postal_code,
                country,
              ].filter(Boolean);
              return parts.length > 0 ? parts.join(', ') : order.shippingAddress;
            } catch {
              return order.shippingAddress;
            }
          })()}
        </p>
      </div>

      {order.notes && (
        <div className="bg-white p-6 border border-outline-variant shadow-sm">
          <h3 className="font-headline font-bold text-sm tracking-widest uppercase border-b border-outline-variant/50 pb-3 mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">notes</span>
            NOTAS E HISTORIAL DE ABONOS
          </h3>
          <p className="text-xs font-body leading-relaxed text-secondary whitespace-pre-line">
            {order.notes}
          </p>
        </div>
      )}
    </div>
  );
};
