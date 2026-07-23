import { useState } from 'react';
import { AdminLayout } from '../../../shared/ui/AdminLayout';
import { SalesChart } from '../../../features/admin-analytics/ui/SalesChart';

export const AdminReportsPage = () => {
  const [isExporting, setIsExporting] = useState(false);

  const handleExportExcel = async () => {
    setIsExporting(true);
    try {
      const token = sessionStorage.getItem('access_token');
      const response = await fetch('/api/admin/reports/sales/export', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (!response.ok) {
        throw new Error('No se pudo exportar el reporte');
      }
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const contentDisposition = response.headers.get('Content-Disposition');
      let filename = 'reporte_ventas.xlsx';
      if (contentDisposition && contentDisposition.includes('filename=')) {
        const matches = /filename="([^"]+)"/.exec(contentDisposition);
        if (matches && matches[1]) {
          filename = matches[1];
        }
      }
      
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      a.remove();
    } catch (error) {
      alert('Hubo un error al exportar el archivo Excel. Intenta de nuevo.');
      console.error(error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <AdminLayout>
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-headline font-bold text-black uppercase tracking-tighter mb-2">REPORTES FINANCIEROS</h2>
          <p className="text-sm font-headline text-secondary uppercase tracking-widest">
            MÉTRICAS DE RENDIMIENTO Y VENTAS
          </p>
        </div>
        <div>
          <button 
            onClick={handleExportExcel}
            disabled={isExporting}
            className="bg-green-700 hover:bg-green-800 transition-colors text-white px-6 py-3 text-[10px] font-headline font-bold uppercase tracking-widest flex items-center gap-2 disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-[16px]">sim_card_download</span>
            {isExporting ? 'GENERANDO EXCEL...' : 'DESCARGAR REPORTE (EXCEL)'}
          </button>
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
