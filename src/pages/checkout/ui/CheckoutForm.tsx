import { useState } from 'react';
import { PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useDispatch } from 'react-redux';
import { clearCart } from '../../../features/cart/model/cartSlice';

export const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const dispatch = useDispatch();
  
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsLoading(true);
    setError(null);

    const { error: submitError } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/compra-exitosa`,
      },
    });

    if (submitError) {
      if (submitError.type === 'card_error' || submitError.type === 'validation_error') {
        setError(submitError.message ?? 'Ha ocurrido un error con tu tarjeta.');
      } else {
        setError('Ocurrió un error inesperado al procesar el pago.');
      }
    } else {
      dispatch(clearCart());
    }

    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">Datos de Pago</h2>
      
      <div className="mb-6">
        <PaymentElement 
          options={{
            layout: 'tabs',
          }} 
        />
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-3 rounded-md mb-4 text-sm flex items-start gap-2">
          <span className="material-symbols-outlined text-[18px]">error</span>
          <span>{error}</span>
        </div>
      )}

      <button 
        disabled={isLoading || !stripe || !elements} 
        className="w-full bg-black text-white py-3 rounded-lg font-bold hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
      >
        {isLoading ? (
          <>
            <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
            Procesando...
          </>
        ) : (
          <>
            <span className="material-symbols-outlined text-[18px]">lock</span>
            Pagar Ahora
          </>
        )}
      </button>
      
      <p className="text-xs text-center text-gray-500 mt-4 flex items-center justify-center gap-1">
        <span className="material-symbols-outlined text-[14px]">shield</span>
        Pago seguro y encriptado por Stripe
      </p>
    </form>
  );
};
