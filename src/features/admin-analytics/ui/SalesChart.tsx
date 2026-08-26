import { useState } from 'react';
import { useGetSalesReportQuery } from '../../../entities/analytics/reports/api/reportsApi';
import { Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Line, ComposedChart } from 'recharts';

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number | string }>;
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-black text-white p-4 border border-outline font-headline">
        <p className="text-xs uppercase tracking-widest text-secondary mb-2">{label}</p>
        <p className="text-sm font-bold text-green-400">Ingresos: S/ {Number(payload[0].value).toFixed(2)}</p>
        <p className="text-xs font-medium mt-1">Pedidos: {payload[1]?.value || 0}</p>
      </div>
    );
  }
  return null;
};

export const SalesChart = () => {
  const [groupBy, setGroupBy] = useState<'day' | 'month'>('day');
  

  const { data, isLoading, isError } = useGetSalesReportQuery({ groupBy });

  if (isLoading) return <div className="p-8 font-headline font-bold uppercase tracking-widest text-center mt-20">Cargando datos de analítica...</div>;
  if (isError) return <div className="p-8 text-error font-headline font-bold uppercase tracking-widest text-center mt-20">Error al cargar reportes.</div>;

  const chartData = (Array.isArray(data) ? data : []).map(item => {
    let formattedDate = item.date;
    try {
      const d = new Date(item.date);
      // Backend nos puede enviar la fecha iso.
      if (!isNaN(d.getTime())) {
        if (groupBy === 'day') {
          formattedDate = d.toLocaleDateString('es-PE', { day: '2-digit', month: 'short', timeZone: 'UTC' });
        } else {
          formattedDate = d.toLocaleDateString('es-PE', { month: 'long', year: 'numeric', timeZone: 'UTC' });
        }
      }
    } catch {}
    
    return {
      ...item,
      formattedDate
    };
  });

  return (
    <div className="bg-white border border-outline-variant shadow-sm">
      <div className="p-6 border-b border-outline-variant/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h3 className="font-headline font-bold text-sm tracking-widest uppercase flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">bar_chart</span>
          TENDENCIA DE VENTAS
        </h3>
        
        <div className="flex gap-2">
          <button 
            onClick={() => setGroupBy('day')}
            className={`px-4 py-2 text-[10px] font-headline font-bold tracking-widest uppercase transition-colors border ${groupBy === 'day' ? 'bg-black text-white border-black' : 'bg-surface-container-lowest text-secondary border-outline hover:bg-surface-container'}`}
          >
            POR DÍA
          </button>
          <button 
            onClick={() => setGroupBy('month')}
            className={`px-4 py-2 text-[10px] font-headline font-bold tracking-widest uppercase transition-colors border ${groupBy === 'month' ? 'bg-black text-white border-black' : 'bg-surface-container-lowest text-secondary border-outline hover:bg-surface-container'}`}
          >
            POR MES
          </button>
        </div>
      </div>

      <div className="p-6" style={{ height: '400px' }}>
        {chartData.length === 0 ? (
          <div className="h-full flex items-center justify-center font-headline uppercase tracking-widest text-secondary text-sm">
            No hay datos de ventas disponibles para el periodo actual.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
              <XAxis 
                dataKey="formattedDate" 
                tick={{ fontSize: 10, fontFamily: 'Space Grotesk' }}
                tickMargin={10}
                axisLine={false}
                tickLine={false}
              />
              <YAxis 
                yAxisId="left"
                tick={{ fontSize: 10, fontFamily: 'Space Grotesk' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) => `S/ ${value}`}
              />
              <YAxis 
                yAxisId="right" 
                orientation="right" 
                tick={{ fontSize: 10, fontFamily: 'Space Grotesk' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar yAxisId="left" dataKey="revenue" fill="#000000" barSize={30} radius={[2, 2, 0, 0]} />
              <Line yAxisId="right" type="monotone" dataKey="ordersCount" stroke="#7a90a8" strokeWidth={2} dot={{ r: 4, fill: '#7a90a8', strokeWidth: 0 }} />
            </ComposedChart>
          </ResponsiveContainer>
        )}
      </div>
      
      <div className="bg-surface-container-lowest p-4 border-t border-outline-variant/50 flex justify-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-black"></div>
          <span className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary">INGRESOS (S/)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#7a90a8]"></div>
          <span className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary">N° PEDIDOS</span>
        </div>
      </div>
    </div>
  );
};
