import { useState } from 'react';
import { useGetCustomersQuery } from '../../../entities/sales/customer/api/customerApi';

export const CustomersTable = () => {
  const [page, setPage] = useState(1);
  const { data, isLoading, isError } = useGetCustomersQuery({ page, limit: 12 });

  const customers = data?.items || [];
  const meta = data
    ? {
        totalPages: data.totalPages || 1,
        currentPage: data.page || 1,
        totalItems: data.total || 0,
      }
    : null;

  const handleNextPage = () => {
    if (meta && page < meta.totalPages) setPage(page + 1);
  };

  const handlePrevPage = () => {
    if (page > 1) setPage(page - 1);
  };

  if (isLoading) {
    return (
      <div className="p-8 font-headline font-bold uppercase tracking-widest">
        Cargando clientes...
      </div>
    );
  }
  if (isError) {
    return (
      <div className="p-8 text-error font-headline font-bold uppercase tracking-widest">
        Error al cargar clientes.
      </div>
    );
  }

  return (
    <div className="bg-white shadow-sm border border-outline-variant">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-surface-container-lowest text-[10px] font-headline font-bold uppercase tracking-widest text-secondary border-b border-outline-variant/50">
            <tr>
              <th className="px-6 py-4">ID</th>
              <th className="px-6 py-4">CLIENTE / CONTACTO</th>
              <th className="px-6 py-4">TIPO</th>
              <th className="px-6 py-4">REGISTRO</th>
              <th className="px-6 py-4 text-center">CANTIDAD PEDIDOS</th>
              <th className="px-6 py-4 text-right">TOTAL COMPRADO</th>
            </tr>
          </thead>
          <tbody>
            {customers.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-6 py-8 text-center text-secondary font-headline font-medium uppercase text-sm"
                >
                  No se encontraron clientes.
                </td>
              </tr>
            ) : (
              customers.map((customer) => {
                const dateObj = new Date(customer.registeredAt);
                const dateStr = dateObj.toLocaleDateString('es-PE', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                });
                const customerName =
                  `${customer.firstName || ''} ${customer.lastName || ''}`.trim() ||
                  'Sin Nombre';
                const isManualHistorical = Boolean(
                  customer.email?.endsWith('@clientes.luyocampos.local'),
                );

                return (
                  <tr
                    key={customer.id}
                    className="border-b border-outline-variant/30 hover:bg-surface-container-lowest/50 transition-colors"
                  >
                    <td className="px-6 py-4 font-headline font-bold text-xs uppercase">
                      #{customer.id}
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-headline font-bold text-xs uppercase">
                        {customerName}
                      </p>
                      <p className="text-[10px] text-secondary tracking-widest mt-0.5">
                        {isManualHistorical
                          ? customer.phone
                            ? `CEL: ${customer.phone}`
                            : 'Sin correo registrado'
                          : customer.email}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      {isManualHistorical ? (
                        <span className="bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 text-[9px] font-bold tracking-widest uppercase">
                          MANUAL / HISTÓRICO
                        </span>
                      ) : (
                        <span className="bg-sky-50 text-sky-800 border border-sky-200 px-2 py-0.5 text-[9px] font-bold tracking-widest uppercase">
                          CUENTA WEB
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 font-headline font-medium text-xs text-secondary uppercase">
                      {dateStr}
                    </td>
                    <td className="px-6 py-4 text-center font-headline font-bold text-xs">
                      {customer.ordersCount || 0}
                    </td>
                    <td className="px-6 py-4 text-right font-headline font-bold text-xs text-primary">
                      S/ {Number(customer.totalSpent || 0).toFixed(2)}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {meta && meta.totalPages > 1 && (
        <div className="flex items-center justify-between p-4 border-t border-outline-variant/50 bg-surface-container-lowest">
          <div className="text-[10px] font-headline font-bold text-secondary tracking-widest uppercase">
            PÁGINA {meta.currentPage || page} DE {meta.totalPages} (
            {meta.totalItems} TOTAL)
          </div>
          <div className="flex gap-2">
            <button
              onClick={handlePrevPage}
              disabled={page === 1}
              className="px-4 py-2 border border-outline-variant text-[10px] font-headline font-bold tracking-widest uppercase disabled:opacity-50 hover:bg-surface-container transition-colors"
            >
              ANTERIOR
            </button>
            <button
              onClick={handleNextPage}
              disabled={page >= meta.totalPages}
              className="px-4 py-2 border border-outline-variant text-[10px] font-headline font-bold tracking-widest uppercase disabled:opacity-50 hover:bg-surface-container transition-colors"
            >
              SIGUIENTE
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
