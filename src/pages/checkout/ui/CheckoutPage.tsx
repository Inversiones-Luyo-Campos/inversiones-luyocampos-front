import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../../app/store';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useCheckoutCartMutation, usePreviewCartMutation } from '../../../entities/sales/cart/api/cartApi';
import { useGetProfileQuery, useGetAddressesQuery } from '../../../entities/profile/api/profileApi';
import { CheckoutForm } from './CheckoutForm';
import { useNavigate, useLocation } from 'react-router-dom';
import { Header } from '../../../widgets/header/ui/Header';
import { Footer } from '../../../widgets/footer/ui/Footer';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY || 'pk_test_placeholder');

export const CheckoutPage = () => {
  const { items, sessionId } = useSelector((state: RootState) => state.cart);
  const [checkoutCart, { data, isLoading, error }] = useCheckoutCartMutation();
  const [previewCart, { data: previewData }] = usePreviewCartMutation();
  const { data: profile } = useGetProfileQuery(undefined, {
    skip: !sessionStorage.getItem('access_token')
  });
  const { data: savedAddresses } = useGetAddressesQuery(undefined, {
    skip: !sessionStorage.getItem('access_token')
  });
  const navigate = useNavigate();
  const location = useLocation();
  const { couponDiscount = 0, couponCode } = location.state || {};

  useEffect(() => {
    if (items.length > 0) {
      previewCart({
        items: items.map(item => ({
          productId: item.productId,
          variantSku: item.variantSku,
          quantity: item.quantity,
          unitPrice: item.price
        }))
      });
    }
  }, [items, previewCart]);

  const finalTotal = Math.max(0, (previewData ? previewData.finalTotal : items.reduce((acc, item) => acc + item.price * item.quantity, 0)) - couponDiscount);

  const [shippingData, setShippingData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: 'Trujillo, La Libertad',
  });
  const [hasSyncedProfile, setHasSyncedProfile] = useState(false);

  useEffect(() => {
    if (profile && !hasSyncedProfile) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const defaultAddress = savedAddresses?.find((a: any) => a.is_default);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShippingData({
        name: `${profile.firstName || ''} ${profile.lastName || ''}`.trim(),
        phone: profile.phone || '',
        email: profile.email || '',
        address: defaultAddress ? `${defaultAddress.street} ${defaultAddress.references || ''}`.trim() : '',
        city: 'Trujillo, La Libertad',
      });
      setHasSyncedProfile(true);
    }
  }, [profile, savedAddresses, hasSyncedProfile]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSelectAddress = (address: any) => {
    setShippingData(prev => ({
      ...prev,
      address: address.street,
      city: 'Trujillo, La Libertad',
    }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setShippingData(prev => ({ ...prev, [name]: value }));
  };

  const getErrorMessage = () => {
    if (!error) return null;
    if (typeof error === 'object' && 'data' in error) {
      const errorData = error.data as { message?: string };
      return errorData?.message || 'No se pudo procesar tu compra. Por favor intenta más tarde.';
    }
    return 'No se pudo conectar con el servicio de pagos. Por favor intenta más tarde.';
  };

  useEffect(() => {
    if (items.length > 0) {
      checkoutCart({ sessionId, couponCode }); // Si el backend decide usarlo, lo enviamos.
    }
  }, [sessionId, items.length, checkoutCart, couponCode]);

  if (items.length === 0) {
    return (
      <>
      <Header />
      <main className="pt-40 pb-24 px-8 max-w-[1440px] mx-auto min-h-screen flex items-center justify-center">
        <div className="text-center py-20 bg-surface-container-lowest rounded-xl border border-outline-variant/20 px-12">
          <span className="material-symbols-outlined text-6xl text-secondary mb-4 opacity-50" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>shopping_cart</span>
          <h2 className="text-2xl font-bold mb-4 text-primary">No hay productos para pagar</h2>
          <button onClick={() => navigate('/carrito')} className="px-8 py-3 bg-on-primary-container text-white rounded font-bold tracking-[0.1em] uppercase hover:opacity-90 transition shadow-lg shadow-on-primary-container/20 mt-4">
            Volver al carrito
          </button>
        </div>
      </main>
      <Footer />
      </>
    );
  }

  return (
    <>
    <Header />
    <main className="pt-40 pb-24 px-8 max-w-[1440px] mx-auto min-h-screen">
      <h1 className="text-4xl md:text-5xl font-serif text-primary mb-12 tracking-tight">FINALIZAR COMPRA</h1>
      
      <div className="flex flex-col lg:flex-row gap-16">
        
        {/* Left Column: Shipping Details */}
        <div className="w-full lg:w-[60%]">
          <section>
            <h2 className="text-xl md:text-2xl font-serif text-secondary mb-8 flex items-center gap-4">
              <span className="w-8 h-8 rounded-full border border-outline-variant flex items-center justify-center text-sm font-sans font-medium">1</span>
              DATOS DE ENVÍO
            </h2>
            
            {savedAddresses && savedAddresses.length > 0 && (
              <div className="mb-10 bg-surface-container-low p-6 rounded-lg border border-outline-variant/30">
                <h3 className="text-sm font-bold text-primary tracking-widest uppercase mb-4">Direcciones Guardadas</h3>
                <div className="flex gap-4 overflow-x-auto pb-2 snap-x">
                  {savedAddresses.map((addr) => (
                    <button
                      key={addr.id}
                      type="button"
                      onClick={() => handleSelectAddress(addr)}
                      className="snap-start flex-shrink-0 w-64 text-left p-4 border border-outline-variant rounded hover:border-primary transition-colors bg-white dark:bg-slate-900"
                    >
                      <p className="font-medium text-sm text-on-surface mb-1 truncate">{addr.street}</p>
                      <p className="text-xs text-secondary truncate">{addr.references || addr.district}</p>
                      <p className="text-[10px] text-secondary mt-2 uppercase text-primary font-bold">Usar esta dirección</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <form className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
                <div className="relative">
                  <label className="block text-[10px] uppercase tracking-widest text-secondary font-semibold mb-2">Nombre Completo</label>
                  <input name="name" value={shippingData.name} onChange={handleChange} className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary transition-colors py-2 placeholder:text-outline-variant/50 text-primary" placeholder="Ej. Juan Pérez" type="text"/>
                </div>
                <div className="relative">
                  <label className="block text-[10px] uppercase tracking-widest text-secondary font-semibold mb-2">Teléfono / WhatsApp</label>
                  <input name="phone" value={shippingData.phone} onChange={handleChange} className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary transition-colors py-2 placeholder:text-outline-variant/50 text-primary" placeholder="+51 999 000 000" type="tel"/>
                </div>
                <div className="md:col-span-2 relative">
                  <label className="block text-[10px] uppercase tracking-widest text-secondary font-semibold mb-2">Correo Electrónico</label>
                  <input name="email" value={shippingData.email} onChange={handleChange} className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary transition-colors py-2 placeholder:text-outline-variant/50 text-primary" placeholder="usuario@ejemplo.com" type="email"/>
                </div>
                <div className="md:col-span-2 relative">
                  <label className="block text-[10px] uppercase tracking-widest text-secondary font-semibold mb-2">Dirección de Entrega</label>
                  <input name="address" value={shippingData.address} onChange={handleChange} className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary transition-colors py-2 placeholder:text-outline-variant/50 text-primary" placeholder="Calle, número, departamento..." type="text"/>
                </div>
                <div className="md:col-span-2 relative">
                  <label className="block text-[10px] uppercase tracking-widest text-secondary font-semibold mb-2">Ciudad</label>
                  <input readOnly name="city" value={shippingData.city} className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary transition-colors py-2 text-primary font-bold cursor-not-allowed opacity-80" type="text"/>
                </div>
              </div>
            </form>
          </section>
        </div>

        {/* Right Column: Stripe Payment */}
        <div className="w-full lg:w-[40%]">
          {isLoading && (
            <div className="flex justify-center items-center h-64 bg-surface-container-lowest rounded-xl border border-outline-variant/20 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
              <span className="material-symbols-outlined animate-spin text-4xl text-secondary">progress_activity</span>
            </div>
          )}
          
          {error && (
            <div className="bg-error/10 text-error p-6 rounded-xl border border-error/20 mb-6 shadow-sm">
              <h3 className="font-bold flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined">error</span>
                Error en la compra
              </h3>
              <p className="text-sm">{getErrorMessage()}</p>
            </div>
          )}

          {data?.clientSecret && (
            <Elements 
              stripe={stripePromise} 
              options={{ 
                clientSecret: data.clientSecret,
                appearance: {
                  theme: 'stripe',
                  variables: { colorPrimary: '#160000' }
                }
              }}
            >
              <CheckoutForm finalTotal={finalTotal} shippingData={shippingData} />
            </Elements>
          )}
        </div>
        
      </div>
    </main>
    <Footer />
    </>
  );
};
