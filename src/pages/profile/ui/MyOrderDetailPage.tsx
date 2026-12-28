import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Header } from '../../../widgets/header/ui/Header';
import { Footer } from '../../../widgets/footer/ui/Footer';
import { ProfileSidebar } from '../../../widgets/profile/ui/ProfileSidebar';
import { useGetCustomerOrderByIdQuery } from '../../../entities/sales/order/api/orderApi';
import { CreateTicketModal } from '../../../features/returns/ui/CreateTicketModal';
import { CreateReviewModal } from '../../../features/reviews/ui/CreateReviewModal';
import { ORDER_STATUS_MAPPER } from '../../../entities/sales/order/model/constants';

export function MyOrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: order, isLoading, isError } = useGetCustomerOrderByIdQuery(Number(id), {
    skip: !id,
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [selectedProductToReview, setSelectedProductToReview] = useState<number | null>(null);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex justify-center items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </main>
      </div>
    );
  }

  if (isError || !order) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex justify-center items-center flex-col gap-4">
          <h2 className="text-2xl font-bold">Pedido no encontrado</h2>
          <Link to="/profile/orders" className="text-primary underline">Volver a mis pedidos</Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface font-body">
      <Header />
      
      <main className="flex-1 pt-32 pb-24 px-6 md:px-12 max-w-[1440px] w-full mx-auto">
        <div className="flex flex-col md:flex-row gap-16">
          <ProfileSidebar />
          
          <div className="flex-1">
            <div className="mb-8">
              <Link to="/profile/orders" className="text-sm text-secondary hover:text-primary flex items-center gap-1 mb-4">
                <span className="material-symbols-outlined text-sm">arrow_back</span> Volver a pedidos
              </Link>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h1 className="serif-display text-4xl md:text-5xl font-bold tracking-tighter uppercase">
                  Detalle del Pedido #{order.id}
                </h1>
                <span className="bg-primary-container text-on-primary-container px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wider self-start">
                  {ORDER_STATUS_MAPPER[order.status] || order.status}
                </span>
              </div>
              <p className="text-secondary mt-2">
                Fecha de compra: {new Date(order.createdAt).toLocaleString()}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2 flex flex-col gap-4">
                <h3 className="font-display text-xl font-bold mb-2">Artículos</h3>
                <div className="border border-outline-variant/30 rounded-lg p-6 flex flex-col gap-6 bg-surface">
                  {order.items?.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-start border-b border-outline-variant/10 pb-4 last:border-0 last:pb-0">
                      <div>
                        <p className="font-semibold">
                          {item.quantity}x {item.productName || item.customItemName || item.variantSku || 'Artículo'}
                        </p>
                        {item.promotionNames && item.promotionNames.length > 0 && (
                          <span className="text-[10px] font-bold text-error uppercase mt-1 bg-error/10 px-2 py-0.5 rounded-sm inline-block mb-1">
                            {item.promotionNames.join(', ')}
                          </span>
                        )}
                        <p className="text-sm text-secondary mt-1">
                          S/ {item.unitPrice.toFixed(2)} c/u
                          {(item.discountAmount ?? 0) > 0 && item.originalUnitPrice ? (
                            <span className="ml-2 line-through text-xs opacity-60">S/ {item.originalUnitPrice.toFixed(2)}</span>
                          ) : null}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className="font-bold text-lg">S/ {(item.unitPrice * item.quantity).toFixed(2)}</span>
                        {order.status === 'DELIVERED' && item.productId && (
                          <button 
                            onClick={() => {
                              setSelectedProductToReview(item.productId);
                              setIsReviewModalOpen(true);
                            }}
                            className="text-[11px] font-bold text-primary underline underline-offset-2 hover:text-primary/70 transition-colors uppercase tracking-widest mt-2"
                          >
                            Dejar Reseña
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {order.status === 'DELIVERED' && (
                  <div className="mt-4 p-6 bg-primary-container/20 border border-primary/20 rounded-lg flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <h4 className="font-bold text-primary">¿No estás satisfecho con tu compra?</h4>
                      <p className="text-sm text-secondary">Puedes solicitar un cambio de talla o una devolución.</p>
                    </div>
                    <button 
                      onClick={() => setIsModalOpen(true)}
                      className="whitespace-nowrap px-6 py-3 bg-primary text-on-primary rounded font-bold uppercase tracking-wider text-sm hover:bg-primary/90 transition-colors"
                    >
                      Solicitar Devolución
                    </button>
                  </div>
                )}
                
                {order.status === 'RETURN_REQUESTED' && (
                  <div className="mt-4 p-6 bg-surface-container rounded-lg flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">info</span>
                    <div>
                      <h4 className="font-bold">Devolución en proceso</h4>
                      <p className="text-sm text-secondary">Revisa el estado de tu ticket en la sección Mis Devoluciones.</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-6">
                <div>
                  <h3 className="font-display text-xl font-bold mb-4">Resumen</h3>
                  <div className="border border-outline-variant/30 rounded-lg p-6 bg-surface flex flex-col gap-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-secondary">Subtotal</span>
                      <span>S/ {order.totalAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-secondary">Envío</span>
                      <span>Calculado al checkout</span>
                    </div>
                    <div className="border-t border-outline-variant/30 pt-4 flex justify-between font-bold text-lg mt-2">
                      <span>Total Pagado</span>
                      <span>S/ {order.totalAmount.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {order.shippingAddress && (
                  <div>
                    <h3 className="font-display text-xl font-bold mb-4">Dirección de Envío</h3>
                    <div className="border border-outline-variant/30 rounded-lg p-6 bg-surface text-sm text-secondary">
                      {(() => {
                        try {
                          const parsed = JSON.parse(order.shippingAddress!);
                          const { line1, line2, city, state, postal_code, country } = parsed;
                          const parts = [line1, line2, city, state, postal_code, country].filter(Boolean);
                          return parts.length > 0 ? parts.join(', ') : order.shippingAddress;
                        } catch {
                          return order.shippingAddress;
                        }
                      })()}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />

      <CreateTicketModal 
        orderId={order.id}
        items={order.items || []}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={() => {
          setIsModalOpen(false);
          navigate('/profile/devoluciones');
        }}
      />

      {selectedProductToReview && (
        <CreateReviewModal
          productId={selectedProductToReview}
          isOpen={isReviewModalOpen}
          onClose={() => {
            setIsReviewModalOpen(false);
            setSelectedProductToReview(null);
          }}
        />
      )}
    </div>
  );
}
