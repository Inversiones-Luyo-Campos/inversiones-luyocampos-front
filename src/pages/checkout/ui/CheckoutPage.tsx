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
import type { Address } from '../../../entities/profile/model/profile.types';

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
  
  const [sameAsShipping, setSameAsShipping] = useState(true);
  const [billingData, setBillingData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: 'Trujillo, La Libertad',
  });

  const [hasSyncedProfile, setHasSyncedProfile] = useState(false);

  if (profile && !hasSyncedProfile) {
    const defaultAddress = savedAddresses?.find((a: Address) => a.is_default);
    setShippingData({
      name: `${profile.firstName || ''} ${profile.lastName || ''}`.trim(),
      phone: profile.phone || '',
      email: profile.email || '',
      address: defaultAddress ? `${defaultAddress.street} ${defaultAddress.references || ''}`.trim() : '',
      city: 'Trujillo, La Libertad',
    });
    setHasSyncedProfile(true);
  }

  const handleSelectAddress = (address: Address) => {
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

  const handleBillingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setBillingData(prev => ({ ...prev, [name]: value }));
  };

  const handleProceedToPayment = () => {
    const finalBillingData = sameAsShipping ? shippingData : billingData;
    
    // Format required by backend
    const shippingAddress = {
      line1: shippingData.address,
      city: shippingData.city,
      country: 'PE',
      name: shippingData.name,
      phone: shippingData.phone,
      email: shippingData.email
    };
    
    const billingAddress = {
      line1: finalBillingData.address,
      city: finalBillingData.city,
      country: 'PE',
      name: finalBillingData.name,
      phone: finalBillingData.phone,
      email: finalBillingData.email
    };

    checkoutCart({ sessionId, couponCode, shippingAddress, billingAddress });
  };

  const getErrorMessage = () => {
    if (!error) return null;
    if (typeof error === 'object' && 'data' in error) {
      const errorData = error.data as { message?: string };
      return errorData?.message || 'No se pudo procesar tu compra. Por favor intenta más tarde.';
    }
    return 'No se pudo conectar con el servicio de pagos. Por favor intenta más tarde.';
  };

  // Removed automatic checkoutCart on mount to allow capturing billing address first

  if (items.length === 0) {
    return (
      <>
      <Header />
      <main className="pt-40 pb-24 px-8 max-w-[1440px] mx-auto min-h-screen flex items-center justify-center overflow-hidden">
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
    <main className="pt-40 pb-24 px-8 max-w-[1440px] mx-auto min-h-screen overflow-hidden">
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

          <section className="mt-12">
            <h2 className="text-xl md:text-2xl font-serif text-secondary mb-6 flex items-center gap-4">
              <span className="w-8 h-8 rounded-full border border-outline-variant flex items-center justify-center text-sm font-sans font-medium">2</span>
              DATOS DE FACTURACIÓN
            </h2>
            
            <div className="mb-8 flex items-center gap-3">
              <input 
                type="checkbox" 
                id="sameAsShipping" 
                checked={sameAsShipping} 
                onChange={(e) => setSameAsShipping(e.target.checked)}
                className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary"
              />
              <label htmlFor="sameAsShipping" className="text-sm font-medium text-primary cursor-pointer select-none">
                Mi dirección de facturación es la misma que la de entrega
              </label>
            </div>

            {!sameAsShipping && (
              <form className="space-y-10 bg-surface-container-lowest p-6 border border-outline-variant/30 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
                  <div className="relative">
                    <label className="block text-[10px] uppercase tracking-widest text-secondary font-semibold mb-2">Nombre / Razón Social</label>
                    <input name="name" value={billingData.name} onChange={handleBillingChange} className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary transition-colors py-2 placeholder:text-outline-variant/50 text-primary" placeholder="Ej. Juan Pérez" type="text"/>
                  </div>
                  <div className="relative">
                    <label className="block text-[10px] uppercase tracking-widest text-secondary font-semibold mb-2">Teléfono / WhatsApp</label>
                    <input name="phone" value={billingData.phone} onChange={handleBillingChange} className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary transition-colors py-2 placeholder:text-outline-variant/50 text-primary" placeholder="+51 999 000 000" type="tel"/>
                  </div>
                  <div className="md:col-span-2 relative">
                    <label className="block text-[10px] uppercase tracking-widest text-secondary font-semibold mb-2">Correo Electrónico</label>
                    <input name="email" value={billingData.email} onChange={handleBillingChange} className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary transition-colors py-2 placeholder:text-outline-variant/50 text-primary" placeholder="usuario@ejemplo.com" type="email"/>
                  </div>
                  <div className="md:col-span-2 relative">
                    <label className="block text-[10px] uppercase tracking-widest text-secondary font-semibold mb-2">Dirección de Facturación</label>
                    <input name="address" value={billingData.address} onChange={handleBillingChange} className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary transition-colors py-2 placeholder:text-outline-variant/50 text-primary" placeholder="Calle, número, departamento..." type="text"/>
                  </div>
                  <div className="md:col-span-2 relative">
                    <label className="block text-[10px] uppercase tracking-widest text-secondary font-semibold mb-2">Ciudad</label>
                    <input readOnly name="city" value={billingData.city} className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary transition-colors py-2 text-primary font-bold cursor-not-allowed opacity-80" type="text"/>
                  </div>
                </div>
              </form>
            )}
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

          {data?.clientSecret ? (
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
          ) : (
            <div className="bg-surface-container-low p-8 rounded-lg shadow-sm border border-outline-variant/20 sticky top-32">
              <h3 className="text-xl font-serif text-secondary mb-6">Resumen del Pedido</h3>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-secondary">Subtotal ({items.length} productos)</span>
                  <span className="font-bold">S/ {items.reduce((acc, item) => acc + item.price * item.quantity, 0).toFixed(2)}</span>
                </div>
                {couponDiscount > 0 && (
                  <div className="flex justify-between items-center text-sm text-[#1e8e3e]">
                    <span>Descuento aplicado</span>
                    <span className="font-bold">- S/ {couponDiscount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between items-center text-sm">
                  <span className="text-secondary">Envío</span>
                  <span className="font-bold text-secondary">Calculado al checkout</span>
                </div>
              </div>
              <div className="border-t border-outline-variant/30 pt-6 mb-8">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs uppercase tracking-widest text-secondary font-semibold">Total estimado</span>
                  <span className="text-3xl font-serif font-bold text-primary">S/ {finalTotal.toFixed(2)}</span>
                </div>
              </div>
              <button 
                onClick={handleProceedToPayment}
                disabled={isLoading || !shippingData.name || !shippingData.address || !shippingData.phone || !shippingData.email}
                className="w-full bg-on-primary-container text-white py-4 rounded-lg font-bold tracking-widest uppercase shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <span className="material-symbols-outlined animate-spin">progress_activity</span>
                    GENERANDO PAGO...
                  </>
                ) : 'CONTINUAR AL PAGO'}
              </button>
              <p className="text-xs text-center text-secondary mt-4">
                Completarás tu pago de forma segura en el siguiente paso.
              </p>
            </div>
          )}
        </div>
        
      </div>
    </main>
    <Footer />
    </>
  );
};
