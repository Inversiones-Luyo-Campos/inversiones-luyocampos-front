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

interface SalesChartProps {
  groupBy: 'day' | 'month';
  onGroupByChange: (val: 'day' | 'month') => void;
  startDate: string;
  endDate: string;
  onStartDateChange: (val: string) => void;
  onEndDateChange: (val: string) => void;
}

const toIsoDate = (date: Date) => date.toISOString().split('T')[0];

export const SalesChart = ({
  groupBy,
  onGroupByChange,
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
}: SalesChartProps) => {
  const { data, isLoading, isError } = useGetSalesReportQuery({
    groupBy,
    ...(startDate ? { startDate } : {}),
    ...(endDate ? { endDate } : {}),
  });

  const applyPreset = (preset: '30d' | 'thisYear' | 'lastYear' | 'all') => {
    const now = new Date();
    if (preset === '30d') {
      const start = new Date();
      start.setDate(now.getDate() - 30);
      onStartDateChange(toIsoDate(start));
      onEndDateChange(toIsoDate(now));
      onGroupByChange('day');
    } else if (preset === 'thisYear') {
      onStartDateChange(`${now.getFullYear()}-01-01`);
      onEndDateChange(toIsoDate(now));
      onGroupByChange('month');
    } else if (preset === 'lastYear') {
      const lastYear = now.getFullYear() - 1;
      onStartDateChange(`${lastYear}-01-01`);
      onEndDateChange(`${lastYear}-12-31`);
      onGroupByChange('month');
    } else {
      onStartDateChange('');
      onEndDateChange('');
    }
  };

  if (isLoading) return <div className="p-8 font-headline font-bold uppercase tracking-widest text-center mt-20">Cargando datos de analítica...</div>;
  if (isError) return <div className="p-8 text-error font-headline font-bold uppercase tracking-widest text-center mt-20">Error al cargar reportes.</div>;

  const chartData = (Array.isArray(data) ? data : []).map(item => {
    let formattedDate = item.date;
    try {
      const iso = item.date.length === 7 ? `${item.date}-01` : item.date;
      const d = new Date(iso);
      if (!isNaN(d.getTime())) {
        if (groupBy === 'day') {
          formattedDate = d.toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: '2-digit', timeZone: 'UTC' });
        } else {
          formattedDate = d.toLocaleDateString('es-PE', { month: 'short', year: 'numeric', timeZone: 'UTC' });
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
      <div className="p-6 border-b border-outline-variant/50 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h3 className="font-headline font-bold text-sm tracking-widest uppercase flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">bar_chart</span>
            TENDENCIA DE VENTAS
          </h3>
          
          <div className="flex gap-2">
            <button 
              type="button"
              onClick={() => onGroupByChange('day')}
              className={`px-4 py-2 text-[10px] font-headline font-bold tracking-widest uppercase transition-colors border ${groupBy === 'day' ? 'bg-black text-white border-black' : 'bg-surface-container-lowest text-secondary border-outline hover:bg-surface-container'}`}
            >
              POR DÍA
            </button>
            <button 
              type="button"
              onClick={() => onGroupByChange('month')}
              className={`px-4 py-2 text-[10px] font-headline font-bold tracking-widest uppercase transition-colors border ${groupBy === 'month' ? 'bg-black text-white border-black' : 'bg-surface-container-lowest text-secondary border-outline hover:bg-surface-container'}`}
            >
              POR MES
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-outline-variant/30">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <label className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary">
                DESDE:
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => onStartDateChange(e.target.value)}
                className="border border-outline-variant bg-white text-xs px-3 py-1.5 outline-none focus:border-black"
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
                className="border border-outline-variant bg-white text-xs px-3 py-1.5 outline-none focus:border-black"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => applyPreset('30d')}
              className="px-3 py-1.5 border border-outline-variant bg-surface-container-lowest hover:bg-surface-container text-[10px] font-headline font-bold uppercase tracking-widest"
            >
              ÚLTIMOS 30 DÍAS
            </button>
            <button
              type="button"
              onClick={() => applyPreset('thisYear')}
              className="px-3 py-1.5 border border-outline-variant bg-surface-container-lowest hover:bg-surface-container text-[10px] font-headline font-bold uppercase tracking-widest"
            >
              ESTE AÑO
            </button>
            <button
              type="button"
              onClick={() => applyPreset('lastYear')}
              className="px-3 py-1.5 border border-outline-variant bg-surface-container-lowest hover:bg-surface-container text-[10px] font-headline font-bold uppercase tracking-widest"
            >
              AÑO PASADO
            </button>
            <button
              type="button"
              onClick={() => applyPreset('all')}
              className="px-3 py-1.5 border border-outline-variant bg-surface-container-lowest hover:bg-surface-container text-[10px] font-headline font-bold uppercase tracking-widest"
            >
              TODO EL HISTORIAL
            </button>
          </div>
        </div>
      </div>

      <div className="p-6" style={{ height: '400px' }}>
        {chartData.length === 0 ? (
          <div className="h-full flex items-center justify-center font-headline uppercase tracking-widest text-secondary text-sm">
            No hay datos de ventas disponibles para el periodo seleccionado.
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
