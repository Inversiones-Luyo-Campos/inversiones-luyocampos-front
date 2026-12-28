import { useGetDashboardStatsQuery } from '../../../entities/analytics/dashboard/api/dashboardApi';
import { Link } from 'react-router-dom';

export const DashboardStats = () => {
  const { data: stats, isLoading, isError } = useGetDashboardStatsQuery();

  if (isLoading) {
    return (
      <div className="p-8 font-headline font-bold uppercase tracking-widest text-secondary">
        Cargando métricas...
      </div>
    );
  }
  if (isError || !stats) {
    return (
      <div className="p-8 text-error font-headline font-bold uppercase tracking-widest">
        Error al cargar métricas.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-5 mb-10">
      <div className="bg-white p-6 border border-outline-variant shadow-sm flex flex-col justify-between">
        <div className="flex justify-between items-start mb-4">
          <p className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary">
            INGRESOS COBRADOS
          </p>
          <span className="material-symbols-outlined text-green-600">
            payments
          </span>
        </div>
        <p className="text-2xl font-headline font-bold">
          S/ {Number(stats.totalRevenue || 0).toFixed(2)}
        </p>
      </div>

      <div className="bg-white p-6 border border-outline-variant shadow-sm flex flex-col justify-between">
        <div className="flex justify-between items-start mb-4">
          <p className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary">
            SALDOS POR COBRAR
          </p>
          <span className="material-symbols-outlined text-red-600">
            account_balance_wallet
          </span>
        </div>
        <div>
          <p className="text-2xl font-headline font-bold text-red-600">
            S/ {Number(stats.totalPendingBalance || 0).toFixed(2)}
          </p>
          <p className="text-[10px] font-headline text-secondary uppercase tracking-widest mt-1">
            {stats.ordersWithBalanceCount || 0} ÓRDENES CON SALDO
          </p>
        </div>
      </div>

      <div className="bg-white p-6 border border-outline-variant shadow-sm flex flex-col justify-between">
        <div className="flex justify-between items-start mb-4">
          <p className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary">
            PÉRDIDA EN REGALOS
          </p>
          <span className="material-symbols-outlined text-amber-600">
            redeem
          </span>
        </div>
        <div>
          <p className="text-2xl font-headline font-bold text-amber-800">
            S/ {Number(stats.totalGiftLoss || 0).toFixed(2)}
          </p>
          <p className="text-[10px] font-headline text-secondary uppercase tracking-widest mt-1">
            {stats.giftItemsCount || 0} PRENDAS DE CORTESÍA
          </p>
        </div>
      </div>

      <div className="bg-white p-6 border border-outline-variant shadow-sm flex flex-col justify-between">
        <div className="flex justify-between items-start mb-4">
          <p className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary">
            TOTAL DE CLIENTES
          </p>
          <span className="material-symbols-outlined text-blue-600">group</span>
        </div>
        <p className="text-2xl font-headline font-bold">
          {stats.totalCustomers || 0}
        </p>
      </div>

      <div className="bg-white p-6 border border-outline-variant shadow-sm flex flex-col justify-between">
        <div className="flex justify-between items-start mb-4">
          <p className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary">
            POR ENTREGAR
          </p>
          <span className="material-symbols-outlined text-yellow-600">
            pending_actions
          </span>
        </div>
        <div className="flex items-end justify-between">
          <p className="text-2xl font-headline font-bold">
            {stats.pendingOrders || 0}
          </p>
          <Link
            to="/admin/pedidos"
            className="text-[10px] font-headline font-bold text-primary hover:underline uppercase tracking-widest"
          >
            VER TODOS
          </Link>
        </div>
      </div>
    </div>
  );
};
