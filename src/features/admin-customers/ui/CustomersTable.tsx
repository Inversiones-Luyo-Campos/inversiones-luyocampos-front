import { useState } from 'react';
import { useGetCustomersQuery } from '../../../entities/sales/customer/api/customerApi';
import { Pagination } from '../../../shared/ui/Pagination';

export const CustomersTable = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const { data, isLoading, isError } = useGetCustomersQuery({
    page,
    limit: 12,
    ...(search.trim() ? { search: search.trim() } : {}),
  });

  const customers = data?.items || [];
  const meta = data
    ? {
        totalPages: data.totalPages || 1,
        currentPage: data.page || 1,
        totalItems: data.total || 0,
      }
    : null;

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
      <div className="p-4 border-b border-outline-variant/50 bg-surface-container-lowest flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="relative w-full sm:w-96">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary text-[18px]">
            search
          </span>
          <input
            type="text"
            placeholder="Buscar por nombre, correo o teléfono..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full pl-9 pr-4 py-2 border border-outline-variant bg-white text-xs outline-none focus:border-black"
          />
        </div>
        {meta && (
          <div className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary">
            {meta.totalItems} CLIENTES ENCONTRADOS
          </div>
        )}
      </div>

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

      {meta && (
        <Pagination
          currentPage={meta.currentPage || page}
          totalPages={meta.totalPages}
          totalItems={meta.totalItems}
          onPageChange={setPage}
          itemLabel="CLIENTES"
        />
      )}
    </div>
  );
};
