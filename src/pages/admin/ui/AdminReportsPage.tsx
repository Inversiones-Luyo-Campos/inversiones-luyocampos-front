import { useState } from 'react';
import { AdminLayout } from '../../../shared/ui/AdminLayout';
import { SalesChart } from '../../../features/admin-analytics/ui/SalesChart';
import { useExportSalesReportMutation } from '../../../entities/analytics/reports/api/reportsApi';

const getDefaultDateRange = () => {
  const now = new Date();
  const start = `${now.getFullYear()}-01-01`;
  const end = now.toISOString().split('T')[0];
  return { start, end };
};

export const AdminReportsPage = () => {
  const defaults = getDefaultDateRange();
  const [groupBy, setGroupBy] = useState<'day' | 'month'>('month');
  const [startDate, setStartDate] = useState(defaults.start);
  const [endDate, setEndDate] = useState(defaults.end);
  const [exportError, setExportError] = useState('');
  const [exportSalesReport, { isLoading: isExporting }] = useExportSalesReportMutation();

  const handleExportExcel = async () => {
    setExportError('');
    try {
      const blob = await exportSalesReport({
        groupBy,
        ...(startDate ? { startDate } : {}),
        ...(endDate ? { endDate } : {}),
      }).unwrap();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'reporte_ventas.xlsx';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      a.remove();
    } catch {
      setExportError('Hubo un error al exportar el archivo Excel. Intenta de nuevo.');
    }
  };

  return (
    <AdminLayout>
      <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold text-black uppercase tracking-tighter mb-2">REPORTES FINANCIEROS</h2>
          <p className="text-sm font-headline text-secondary uppercase tracking-widest">
            MÉTRICAS DE RENDIMIENTO Y VENTAS
          </p>
        </div>
        <div className="flex flex-col items-end">
          <button 
            onClick={handleExportExcel}
            disabled={isExporting}
            className="bg-green-700 hover:bg-green-800 transition-colors text-white px-6 py-3 text-[10px] font-headline font-bold uppercase tracking-widest flex items-center gap-2 disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-[16px]">sim_card_download</span>
            {isExporting ? 'GENERANDO EXCEL...' : 'DESCARGAR REPORTE (EXCEL)'}
          </button>
          {exportError && (
            <p className="text-red-500 text-xs font-headline font-bold tracking-widest mt-2">{exportError}</p>
          )}
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-8">
        <div className="bg-white p-6 border border-outline-variant shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-2xl">info</span>
            <div>
              <p className="font-headline font-bold text-sm tracking-widest uppercase">CONSOLIDADO DE VENTAS</p>
              <p className="text-xs text-secondary mt-1">Los ingresos incluyen únicamente pedidos activos (excluyendo cancelados y reembolsados).</p>
            </div>
          </div>
        </div>

        <SalesChart
          groupBy={groupBy}
          onGroupByChange={setGroupBy}
          startDate={startDate}
          endDate={endDate}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
        />
      </div>
    </AdminLayout>
  );
};
