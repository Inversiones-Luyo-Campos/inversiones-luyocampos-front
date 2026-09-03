import { useState } from 'react';
import { PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useDispatch } from 'react-redux';
import { clearCart } from '../../../features/cart/model/cartSlice';

export const CheckoutForm = ({ finalTotal, shippingData }: { 
  finalTotal: number;
  shippingData: {
    name: string;
    phone: string;
    email: string;
    address: string;
    city: string;
  };
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const dispatch = useDispatch();
  
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    
    setIsLoading(true);
    setError(null);
    
    const { error: submitError } = await stripe.confirmPayment({
      elements,
      confirmParams: { 
        return_url: `${window.location.origin}/compra-exitosa`,
        shipping: {
          name: shippingData.name,
          phone: shippingData.phone,
          address: {
            line1: shippingData.address,
            line2: '',
            city: shippingData.city,
            state: '',
            postal_code: '',
            country: 'PE', 
          }
        }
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
    <div className="relative lg:sticky top-auto lg:top-32">
      <h2 className="text-xl md:text-2xl font-serif text-secondary mb-8 flex items-center gap-4">
        <span className="w-8 h-8 rounded-full border border-outline-variant flex items-center justify-center text-sm font-sans font-medium">2</span>
        MÉTODO DE PAGO
      </h2>

      <form onSubmit={handleSubmit} className="bg-surface-container-low p-8 rounded-lg shadow-sm border border-outline-variant/20">
        
        {/* Stripe Elements */}
        <div className="mb-8">
          <PaymentElement 
            options={{ layout: 'tabs' }} 
          />
        </div>

        {error && (
          <div className="bg-error-container text-on-error-container p-4 rounded-md mb-6 text-sm flex items-start gap-2">
            <span className="material-symbols-outlined text-[18px]">error</span>
            <span>{error}</span>
          </div>
        )}

        <div className="border-t border-outline-variant/30 pt-8 mb-8">
          <div className="flex justify-between items-baseline mb-8">
            <span className="text-xs uppercase tracking-widest text-secondary font-semibold">Total a pagar</span>
            <span className="text-3xl font-serif font-bold text-primary">S/ {finalTotal.toFixed(2)}</span>
          </div>
          
          <button 
            disabled={isLoading || !stripe || !elements}
            className="w-full bg-on-primary-container text-white py-6 rounded-lg font-bold text-lg tracking-widest uppercase shadow-[0_20px_40px_rgba(255,53,35,0.2)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-3"
          >
            {isLoading ? (
              <>
                <span className="material-symbols-outlined animate-spin text-[24px]">progress_activity</span>
                Procesando...
              </>
            ) : 'CONFIRMAR PEDIDO'}
          </button>
        </div>
        
        <p className="text-xs text-center text-secondary mt-4 flex items-center justify-center gap-1 opacity-70">
          <span className="material-symbols-outlined text-[14px]">shield</span>
          Pago seguro y encriptado por Stripe
        </p>
      </form>
    </div>
  );
};
