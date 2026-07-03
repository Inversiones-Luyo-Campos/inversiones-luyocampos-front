import { AdminLayout } from '../../../shared/ui/AdminLayout';
import { SalesChart } from '../../../features/admin-analytics/ui/SalesChart';

export const AdminReportsPage = () => {
  return (
    <AdminLayout>
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-headline font-bold text-black uppercase tracking-tighter mb-2">REPORTES FINANCIEROS</h2>
          <p className="text-sm font-headline text-secondary uppercase tracking-widest">
            MÉTRICAS DE RENDIMIENTO Y VENTAS
          </p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-8">
        <div className="bg-white p-6 border border-outline-variant shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-2xl">info</span>
            <div>
              <p className="font-headline font-bold text-sm tracking-widest uppercase">CONSOLIDADO DE VENTAS</p>
              <p className="text-xs text-secondary mt-1">Los ingresos incluyen únicamente pedidos marcados como Pagados, Enviados o Entregados.</p>
            </div>
          </div>
        </div>

        <SalesChart />
      </div>
    </AdminLayout>
  );
};
