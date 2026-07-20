import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../../app/store';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useCheckoutCartMutation } from '../../../entities/sales/cart/api/cartApi';
import { CheckoutForm } from './CheckoutForm';
import { useNavigate } from 'react-router-dom';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY || 'pk_test_placeholder');

export const CheckoutPage = () => {
  const { items, sessionId } = useSelector((state: RootState) => state.cart);
  const [checkoutCart, { data, isLoading, error }] = useCheckoutCartMutation();
  const navigate = useNavigate();

  useEffect(() => {
    if (items.length > 0) {
      checkoutCart(sessionId);
    }
  }, [sessionId, items.length, checkoutCart]);

  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">No hay productos para pagar</h2>
        <button onClick={() => navigate('/carrito')} className="text-blue-600 hover:underline">
          Volver al carrito
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <h1 className="text-3xl font-bold mb-8 text-gray-900">Finalizar Compra</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Columna Izquierda: Formulario Stripe */}
        <div className="flex-1">
          {isLoading && (
            <div className="flex justify-center items-center h-64 bg-gray-50 rounded-xl border border-gray-100">
              <span className="material-symbols-outlined animate-spin text-4xl text-gray-400">progress_activity</span>
            </div>
          )}
          
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100">
              <h3 className="font-bold flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined">error</span>
                Error al iniciar checkout
              </h3>
              <p>No se pudo conectar con el servicio de pagos. Por favor intenta más tarde.</p>
            </div>
          )}

          {data?.clientSecret && (
            <Elements 
              stripe={stripePromise} 
              options={{ 
                clientSecret: data.clientSecret,
                appearance: {
                  theme: 'stripe',
                  variables: {
                    colorPrimary: '#000000',
                  }
                }
              }}
            >
              <CheckoutForm />
            </Elements>
          )}
        </div>

        {/* Columna Derecha: Resumen del Pedido */}
        <div className="lg:w-[380px]">
          <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 sticky top-24">
            <h3 className="text-xl font-bold mb-4 text-gray-800">Resumen del Pedido</h3>
            
            <div className="flex flex-col gap-4 max-h-80 overflow-y-auto pr-2 mb-6 divide-y divide-gray-100">
              {items.map((item) => (
                <div key={item.variantSku} className="flex gap-4 items-center pt-4 first:pt-0">
                  <div className="relative">
                    <img src={item.imageUrl} alt={item.name} className="w-16 h-16 object-cover rounded-md border bg-white" />
                    <span className="absolute -top-2 -right-2 bg-gray-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shadow-sm">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-sm text-gray-900 line-clamp-2" title={item.name}>{item.name}</h4>
                    <p className="font-semibold mt-1 text-sm text-gray-700">S/ {(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t pt-4">
              <div className="flex justify-between mb-2 text-sm text-gray-600">
                <span>Subtotal</span>
                <span>S/ {total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-4 text-sm text-gray-600">
                <span>Envío</span>
                <span>Gratis</span>
              </div>
              <div className="flex justify-between items-end border-t pt-4">
                <span className="font-bold text-gray-900 text-lg">Total a Pagar</span>
                <span className="font-bold text-2xl text-gray-900">S/ {total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
