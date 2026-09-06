import { useState } from 'react';
import { useGetLowStockAlertsQuery } from '../../../entities/catalog/inventory/api/inventoryApi';
import { useGetSettingsQuery } from '../../../entities/admin/settings/api/settingsApi';
import { Link } from 'react-router-dom';

export const LowStockAlerts = () => {
  const { data: settings } = useGetSettingsQuery();
  const globalThreshold = settings?.LOW_STOCK_THRESHOLD?.value ? Number(settings.LOW_STOCK_THRESHOLD.value) : 3;
  
  const [localThreshold, setLocalThreshold] = useState<number | null>(null);
  const activeThreshold = localThreshold !== null ? localThreshold : globalThreshold;

  const { data: alerts = [], isLoading, isError } = useGetLowStockAlertsQuery({ threshold: activeThreshold });

  if (isLoading) {
    return (
      <div className="bg-white shadow-sm border border-outline-variant p-6 h-full flex flex-col justify-center items-center">
        <p className="font-headline font-bold uppercase tracking-widest text-secondary text-sm">Cargando alertas...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="bg-error/10 shadow-sm border border-error p-6 h-full flex flex-col justify-center items-center">
        <p className="font-headline font-bold uppercase tracking-widest text-error text-sm">Error al cargar alertas</p>
      </div>
    );
  }

  const hasAlerts = alerts.length > 0;

  return (
    <div className="bg-white shadow-sm border border-outline-variant flex flex-col h-full">
      <div className="p-6 border-b border-outline-variant flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className={`material-symbols-outlined ${hasAlerts ? 'text-error' : 'text-secondary'}`}>
            warning
          </span>
          <div>
            <h2 className="font-headline font-bold text-lg uppercase tracking-tight text-[#160000] leading-none">
              Alertas de Stock
            </h2>
            <div className="flex items-center gap-2 mt-1">
              <label className="text-[10px] font-headline font-bold text-secondary uppercase tracking-widest">
                Filtro Vista:
              </label>
              <div className="flex flex-col">
                <select 
                  value={activeThreshold}
                  onChange={(e) => setLocalThreshold(Number(e.target.value))}
                  className="text-[10px] bg-transparent border-b border-outline-variant text-[#160000] focus:outline-none focus:border-primary font-bold cursor-pointer"
                >
                  <option value={3}>3 o menos</option>
                  <option value={5}>5 o menos</option>
                  <option value={10}>10 o menos</option>
                  <option value={20}>20 o menos</option>
                </select>
                {localThreshold !== null && localThreshold !== globalThreshold && (
                  <span className="text-[8px] text-secondary mt-0.5 leading-tight italic">
                    Vista temporal. <Link to="/admin/configuracion" className="underline hover:text-primary">Cambiar global</Link>
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
        {hasAlerts && (
          <span className="bg-error text-white text-xs font-bold px-2 py-1 rounded-full self-start">
            {alerts.length}
          </span>
        )}
      </div>

      <div className="p-0 overflow-y-auto max-h-[400px]">
        {!hasAlerts ? (
          <div className="p-8 text-center">
            <span className="material-symbols-outlined text-4xl text-secondary/30 mb-2">check_circle</span>
            <p className="font-headline font-medium text-sm text-secondary uppercase tracking-wider">
              Inventario Saludable
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-outline-variant/30">
            {alerts.map((alert, index) => (
              <li key={`${alert.productId}-${alert.variantSku}-${index}`} className="p-4 flex items-center gap-4 hover:bg-error/5 transition-colors">
                <div className="w-12 h-12 flex-shrink-0 border border-outline-variant bg-surface-dim">
                  <img 
                    src={alert.imageUrl || 'https://via.placeholder.com/48?text=No+Img'} 
                    alt={alert.productName} 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-headline font-bold text-sm text-[#160000] truncate" title={alert.productName}>
                    {alert.productName}
                  </p>
                  <p className="text-xs text-secondary truncate uppercase font-mono tracking-wider">
                    {alert.variantSku}
                  </p>
                </div>
                <div className="flex-shrink-0 text-right">
                  <p className="font-headline font-bold text-error text-lg leading-none">
                    {alert.stock}
                  </p>
                  <p className="text-[10px] text-error font-medium uppercase tracking-widest mt-1">
                    Quedan
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
      
      {hasAlerts && (
        <div className="p-4 border-t border-outline-variant bg-surface-container-lowest">
          <Link 
            to="/admin/productos" 
            className="w-full block text-center font-headline font-bold text-[11px] uppercase tracking-widest text-secondary hover:text-[#160000] transition-colors py-2"
          >
            Ir a Ajustar Inventario →
          </Link>
        </div>
      )}
    </div>
  );
};
