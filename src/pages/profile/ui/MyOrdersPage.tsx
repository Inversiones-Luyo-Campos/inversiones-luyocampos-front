import { useState } from 'react';
import { Header } from '../../../widgets/header/ui/Header';
import { Footer } from '../../../widgets/footer/ui/Footer';
import { ProfileSidebar } from '../../../widgets/profile/ui/ProfileSidebar';
import { useGetCustomerOrdersQuery } from '../../../entities/sales/order/api/orderApi';
import { Link } from 'react-router-dom';
import { ORDER_STATUS_MAPPER } from '../../../entities/sales/order/model/constants';

export function MyOrdersPage() {
  const [page, setPage] = useState(1);
  const limit = 10;
  
  const { data, isLoading } = useGetCustomerOrdersQuery({ page, limit });

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface selection:bg-on-primary-container selection:text-white font-body">
      <Header />
      
      <main className="flex-1 pt-32 pb-24 px-6 md:px-12 max-w-[1440px] w-full mx-auto">
        <div className="flex flex-col md:flex-row gap-16">
          <ProfileSidebar />
          
          <div className="flex-1">
            <header className="mb-16">
              <h1 className="serif-display text-5xl md:text-7xl font-bold tracking-tighter text-on-surface mb-4 uppercase">MIS PEDIDOS</h1>
              <p className="font-body text-lg text-on-secondary-fixed-variant font-light">
                Historial de tus compras recientes
              </p>
            </header>
            
            {isLoading ? (
              <div className="flex justify-center p-12">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
              </div>
            ) : data?.items?.length ? (
              <div className="flex flex-col gap-8">
                {data.items.map((order) => (
                  <div key={order.id} className="border border-outline-variant/30 rounded-lg p-6 flex flex-col gap-4">
                    <div className="flex justify-between items-center border-b border-outline-variant/10 pb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-sm text-secondary uppercase tracking-widest font-semibold truncate max-w-[200px] md:max-w-[400px]" title={order.items && order.items.length > 0 ? order.items[0].productName : ''}>
                            {order.items && order.items.length > 0 
                              ? `${order.items[0].productName || 'Producto'}${order.items.length > 1 ? ' y otros más' : ''}` 
                              : 'Pedido'}
                          </p>
                          <span className="text-xs text-secondary/50 font-medium whitespace-nowrap">N° {order.id}</span>
                        </div>
                        <p className="text-xs text-secondary/70">{new Date(order.createdAt!).toLocaleDateString()}</p>
                      </div>
                      <div className="text-right">
                        <span className="bg-primary-container text-on-primary-container px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                          {ORDER_STATUS_MAPPER[order.status] || order.status}
                        </span>
                        <p className="font-display font-bold mt-2">S/ {order.totalAmount.toFixed(2)}</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      {order.items?.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center text-sm">
                          <span className="text-secondary">{item.quantity}x Variante: {item.variantSku}</span>
                          <span className="font-semibold">S/ {(item.unitPrice * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 pt-4 border-t border-outline-variant/10 flex justify-end">
                      <Link 
                        to={`/profile/orders/${order.id}`}
                        className="text-primary hover:text-primary/80 uppercase text-xs tracking-widest font-semibold transition-colors"
                      >
                        Ver Detalles →
                      </Link>
                    </div>
                  </div>
                ))}
                
                <div className="flex justify-between mt-8">
                  <button 
                    disabled={page === 1} 
                    onClick={() => setPage(page - 1)}
                    className="px-4 py-2 border border-outline-variant/30 rounded disabled:opacity-50"
                  >
                    Anterior
                  </button>
                  <span className="py-2">Página {page} de {data.totalPages}</span>
                  <button 
                    disabled={page === data.totalPages} 
                    onClick={() => setPage(page + 1)}
                    className="px-4 py-2 border border-outline-variant/30 rounded disabled:opacity-50"
                  >
                    Siguiente
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-24 bg-surface-container/20 rounded-lg border border-outline-variant/10">
                <span className="material-symbols-outlined text-6xl text-secondary/30 mb-4">inventory_2</span>
                <h3 className="font-display text-xl text-secondary mb-2">Aún no tienes pedidos</h3>
                <p className="text-sm text-secondary/70 mb-8">Explora nuestro catálogo y realiza tu primera compra.</p>
                <Link to="/moda-y-textil" className="bg-primary text-on-primary px-8 py-3 rounded uppercase font-semibold tracking-widest text-sm hover:bg-primary/90 transition-colors">
                  Ir al catálogo
                </Link>
              </div>
            )}
            
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
