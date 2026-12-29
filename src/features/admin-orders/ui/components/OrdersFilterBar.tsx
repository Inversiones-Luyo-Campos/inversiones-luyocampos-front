import type {
  OrderSource,
  OrderStatus,
} from '../../../../entities/sales/order/model/types';

interface OrdersFilterBarProps {
  statusFilter: OrderStatus | '';
  onStatusChange: (val: OrderStatus | '') => void;
  sourceFilter: OrderSource | '';
  onSourceChange: (val: OrderSource | '') => void;
  onlyBalanceDue: boolean;
  onBalanceDueChange: (checked: boolean) => void;
  customerSearch: string;
  onCustomerSearchChange: (val: string) => void;
  orderIdSearch: string;
  onOrderIdSearchChange: (val: string) => void;
  startDate: string;
  onStartDateChange: (val: string) => void;
  endDate: string;
  onEndDateChange: (val: string) => void;
}

export const OrdersFilterBar = ({
  statusFilter,
  onStatusChange,
  sourceFilter,
  onSourceChange,
  onlyBalanceDue,
  onBalanceDueChange,
  customerSearch,
  onCustomerSearchChange,
  orderIdSearch,
  onOrderIdSearchChange,
  startDate,
  onStartDateChange,
  endDate,
  onEndDateChange,
}: OrdersFilterBarProps) => {
  return (
    <div className="flex flex-col gap-3 p-4 border-b border-outline-variant/50 bg-surface-container-lowest">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <label className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary">
              ESTADO:
            </label>
            <select
              value={statusFilter}
              onChange={(e) =>
                onStatusChange(e.target.value as OrderStatus | '')
              }
              className="border border-outline-variant bg-white text-xs px-3 py-2 uppercase font-headline outline-none"
            >
              <option value="">TODOS</option>
              <option value="PENDING">PENDIENTES</option>
              <option value="PAID">PAGADOS</option>
              <option value="SHIPPED">ENVIADOS</option>
              <option value="DELIVERED">ENTREGADOS</option>
              <option value="CANCELLED">CANCELADOS</option>
              <option value="RETURN_REQUESTED">DEV. SOLICITADAS</option>
              <option value="REFUNDED">REEMBOLSADOS</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary">
              ORIGEN:
            </label>
            <select
              value={sourceFilter}
              onChange={(e) =>
                onSourceChange(e.target.value as OrderSource | '')
              }
              className="border border-outline-variant bg-white text-xs px-3 py-2 uppercase font-headline outline-none"
            >
              <option value="">TODOS LOS CANALES</option>
              <option value="WEB">TIENDA WEB</option>
              <option value="MANUAL">VENTAS MANUALES</option>
              <option value="HISTORICAL_EXCEL">HISTORIAL EXCEL</option>
            </select>
          </div>

          <label className="flex items-center gap-2 px-3 py-2 border border-outline-variant bg-white text-[10px] font-headline font-bold uppercase tracking-widest cursor-pointer select-none">
            <input
              type="checkbox"
              checked={onlyBalanceDue}
              onChange={(e) => onBalanceDueChange(e.target.checked)}
              className="rounded border-outline-variant text-black focus:ring-black"
            />
            CON SALDO POR COBRAR
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <label className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary">
              CLIENTE:
            </label>
            <input
              type="text"
              placeholder="Nombre o celular..."
              value={customerSearch}
              onChange={(e) => onCustomerSearchChange(e.target.value)}
              className="border border-outline-variant bg-white text-xs px-3 py-2 outline-none w-44 focus:border-primary"
            />
          </div>

          <div className="flex items-center gap-2">
            <label className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary">
              ID:
            </label>
            <input
              type="text"
              placeholder="Ej. 15"
              value={orderIdSearch}
              onChange={(e) => onOrderIdSearchChange(e.target.value)}
              className="border border-outline-variant bg-white text-xs px-3 py-2 outline-none w-24 focus:border-primary"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-outline-variant/30">
        <div className="flex items-center gap-2">
          <label className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary">
            DESDE:
          </label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => onStartDateChange(e.target.value)}
            className="border border-outline-variant bg-white text-xs px-3 py-1.5 outline-none focus:border-primary"
          />
        </div>

        <div className="flex items-center gap-2">
          <label className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary">
            HASTA:
          </label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => onEndDateChange(e.target.value)}
            className="border border-outline-variant bg-white text-xs px-3 py-1.5 outline-none focus:border-primary"
          />
        </div>

        {(startDate || endDate) && (
          <button
            type="button"
            onClick={() => {
              onStartDateChange('');
              onEndDateChange('');
            }}
            className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary hover:text-black underline"
          >
            LIMPIAR FECHAS
          </button>
        )}
      </div>
    </div>
  );
};
