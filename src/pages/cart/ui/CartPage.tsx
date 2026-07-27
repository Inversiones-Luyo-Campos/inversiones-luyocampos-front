import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../../app/store';
import { removeItem, updateQuantity } from '../../../features/cart/model/cartSlice';
import { useNavigate, Link } from 'react-router-dom';
import { Header } from '../../../widgets/header/ui/Header';
import { Footer } from '../../../widgets/footer/ui/Footer';

export const CartPage = () => {
  const { items } = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleRemove = (variantSku: string) => {
    dispatch(removeItem(variantSku));
  };

  const handleQuantityChange = (variantSku: string, newQuantity: number) => {
    if (newQuantity > 0) {
      dispatch(updateQuantity({ variantSku, quantity: newQuantity }));
    }
  };

  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
    <Header />
    <main className="max-w-[1440px] mx-auto px-8 pt-40 pb-24 min-h-screen">
      <div className="flex flex-col lg:flex-row gap-16 items-start">
        
        {/* Left Column: Items (65%) */}
        <section className="w-full lg:w-[65%] space-y-12">
          <header className="border-b border-outline-variant/20 pb-8">
            <h1 className="text-4xl md:text-5xl font-serif text-primary tracking-tight">CARRITO DE COMPRAS</h1>
          </header>
          
          {items.length === 0 ? (
            <div className="text-center py-20 bg-surface-container-lowest rounded-xl border border-outline-variant/20">
              <span className="material-symbols-outlined text-6xl text-secondary mb-4 opacity-50" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>shopping_cart</span>
              <h2 className="text-xl font-medium text-primary mb-6">Tu carrito está vacío</h2>
              <button 
                onClick={() => navigate('/')}
                className="px-8 py-3 bg-on-primary-container text-white rounded font-bold tracking-[0.1em] uppercase hover:opacity-90 transition shadow-lg shadow-on-primary-container/20"
              >
                Continuar Comprando
              </button>
            </div>
          ) : (
            <div className="space-y-10">
              {items.map((item) => (
                <div key={item.variantSku} className="flex flex-col sm:flex-row gap-8 group">
                  <div className="w-full sm:w-48 aspect-[3/4] bg-surface-container-low overflow-hidden rounded-lg relative flex-shrink-0">
                    <img 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                      alt={item.name} 
                      src={item.imageUrl}
                    />
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between py-2">
                    <div className="space-y-2">
                      <div className="flex justify-between items-start">
                        <h2 className="text-xl font-bold text-primary tracking-tight pr-4">{item.name}</h2>
                        <span className="text-xl font-bold text-primary whitespace-nowrap">S/ {(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                      <p className="text-secondary text-sm">SKU: {item.variantSku}</p>
                      <p className="text-secondary text-sm">Precio unitario: S/ {item.price.toFixed(2)}</p>
                    </div>
                    
                    <div className="flex items-center justify-between mt-8">
                      <div className="flex items-center border border-outline-variant/30 rounded-full px-4 py-2 gap-6 bg-surface-container-lowest">
                        <button 
                          onClick={() => handleQuantityChange(item.variantSku, item.quantity - 1)}
                          className="text-secondary hover:text-on-primary-container transition-colors flex items-center justify-center"
                        >
                          <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>remove</span>
                        </button>
                        <span className="font-medium text-primary w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => handleQuantityChange(item.variantSku, item.quantity + 1)}
                          className="text-secondary hover:text-on-primary-container transition-colors flex items-center justify-center"
                        >
                          <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>add</span>
                        </button>
                      </div>
                      
                      <button 
                        onClick={() => handleRemove(item.variantSku)}
                        className="text-sm font-medium text-secondary hover:text-on-primary-container underline underline-offset-4 transition-all uppercase tracking-wider flex items-center gap-1"
                      >
                        <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>delete</span>
                        Eliminar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              <div className="h-px bg-outline-variant/20 w-full"></div>
            </div>
          )}
        </section>

        {/* Right Column: Order Summary (35%) */}
        {items.length > 0 && (
          <aside className="w-full lg:w-[35%] sticky top-32">
            <div className="bg-surface-container-low border border-outline-variant/20 p-8 md:p-10 space-y-8 shadow-[0_4px_24px_rgba(0,0,0,0.02)] rounded-lg">
              <h3 className="text-2xl font-serif text-primary">RESUMEN DEL PEDIDO</h3>
              
              <div className="space-y-4 text-secondary">
                <div className="flex justify-between items-center">
                  <span className="text-sm uppercase tracking-wider">Subtotal ({totalItems} artículos)</span>
                  <span className="text-primary font-medium">S/ {total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm uppercase tracking-wider">Envío</span>
                  <span className="text-sm italic">Calculado en el pago</span>
                </div>
              </div>
              
              <div className="h-px bg-outline-variant/40 w-full"></div>
              
              <div className="flex justify-between items-end">
                <span className="text-sm font-bold text-primary uppercase tracking-widest">TOTAL</span>
                <span className="text-3xl font-bold text-primary tracking-tighter">S/ {total.toFixed(2)}</span>
              </div>
              
              <button 
                onClick={() => navigate('/checkout')}
                className="w-full bg-on-primary-container text-white py-5 rounded-md font-bold text-sm tracking-[0.2em] uppercase hover:opacity-90 transition-all active:scale-[0.98] shadow-lg shadow-on-primary-container/20 flex justify-center items-center gap-2"
              >
                PROCEDER AL PAGO <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
              
              <div className="flex flex-col items-center gap-4 pt-4">
                <p className="text-[10px] text-secondary/60 uppercase tracking-widest text-center">Pagos seguros y encriptados</p>
                <div className="flex gap-4 opacity-40 grayscale">
                  <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>payments</span>
                  <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>shield</span>
                  <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>verified_user</span>
                </div>
              </div>
            </div>
            
            <div className="mt-8 px-2 space-y-4">
              <Link to="/" className="flex items-center gap-2 text-xs font-medium text-secondary hover:text-primary transition-colors group">
                <span className="material-symbols-outlined text-sm transition-transform group-hover:-translate-x-1" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>arrow_back</span>
                CONTINUAR COMPRANDO
              </Link>
            </div>
          </aside>
        )}
        
      </div>
    </main>
    <Footer />
    </>
  );
};
