import { AdminLayout } from '../../../shared/ui/AdminLayout';
import { DashboardStats } from '../../../features/admin-analytics/ui/DashboardStats';
import { RecentOrders } from '../../../features/admin-analytics/ui/RecentOrders';
import { LowStockAlerts } from '../../../features/admin-inventory/ui/LowStockAlerts';

export const AdminDashboardPage = () => {
  return (
    <AdminLayout>
      <div className="mb-8">
        <h2 className="text-3xl font-headline font-bold text-black uppercase tracking-tighter mb-2">DASHBOARD</h2>
        <p className="text-sm font-headline text-secondary uppercase tracking-widest">
          RESUMEN GLOBAL DE OPERACIONES Y VENTAS
        </p>
      </div>
      
      <DashboardStats />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        <div className="lg:col-span-2">
          <RecentOrders />
        </div>
        <div className="lg:col-span-1 flex flex-col gap-8">
          <LowStockAlerts />
          <div className="bg-surface-container-lowest p-6 border border-outline-variant flex flex-col justify-center items-center text-center flex-1">
            <span className="material-symbols-outlined text-4xl text-outline mb-4">monitoring</span>
            <h4 className="font-headline font-bold text-sm tracking-widest uppercase mb-2">ANÁLISIS PROFUNDO</h4>
            <p className="text-xs text-secondary mb-6 leading-relaxed">
              Para visualizar métricas gráficas de ingresos a lo largo del tiempo, visita el panel de reportes.
            </p>
            <a href="/admin/reportes" className="bg-black text-white px-6 py-3 text-[10px] font-headline font-bold uppercase tracking-widest hover:bg-black/80 transition-colors">
              IR A REPORTES
            </a>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
