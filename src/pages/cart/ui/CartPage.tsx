import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../../app/store';
import { removeItem, updateQuantity } from '../../../features/cart/model/cartSlice';
import { useNavigate } from 'react-router-dom';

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

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <h1 className="text-3xl font-bold mb-8 text-gray-900">Tu Carrito de Compras</h1>

      {items.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-xl">
          <span className="material-symbols-outlined text-6xl text-gray-300 mb-4">shopping_cart</span>
          <h2 className="text-xl font-medium text-gray-600 mb-4">Tu carrito está vacío</h2>
          <button 
            onClick={() => navigate('/')}
            className="px-6 py-2 bg-black text-white rounded hover:bg-gray-800 transition"
          >
            Continuar Comprando
          </button>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="hidden sm:grid sm:grid-cols-12 bg-gray-50 p-4 border-b text-sm font-medium text-gray-500">
                <div className="col-span-6">Producto</div>
                <div className="col-span-2 text-center">Precio</div>
                <div className="col-span-2 text-center">Cantidad</div>
                <div className="col-span-2 text-right">Subtotal</div>
              </div>
              
              <div className="divide-y divide-gray-100">
                {items.map((item) => (
                  <div key={item.variantSku} className="p-4 sm:grid sm:grid-cols-12 items-center flex flex-col sm:flex-row gap-4 sm:gap-0">
                    <div className="col-span-6 flex gap-4 w-full sm:w-auto">
                      <img src={item.imageUrl} alt={item.name} className="w-20 h-20 object-cover rounded-md border" />
                      <div className="flex-1 flex flex-col justify-center">
                        <h3 className="font-medium text-gray-900 line-clamp-2">{item.name}</h3>
                        <p className="text-sm text-gray-500 mt-1">SKU: {item.variantSku}</p>
                        <button 
                          onClick={() => handleRemove(item.variantSku)} 
                          className="text-red-500 text-sm mt-2 text-left hover:underline flex items-center gap-1 sm:hidden"
                        >
                          <span className="material-symbols-outlined text-[16px]">delete</span> Eliminar
                        </button>
                      </div>
                    </div>
                    
                    <div className="col-span-2 text-center font-medium w-full sm:w-auto flex justify-between sm:block">
                      <span className="sm:hidden text-gray-500 font-normal">Precio: </span>
                      S/ {item.price.toFixed(2)}
                    </div>
                    
                    <div className="col-span-2 flex justify-center w-full sm:w-auto">
                      <div className="flex items-center border rounded-md">
                        <button 
                          onClick={() => handleQuantityChange(item.variantSku, item.quantity - 1)}
                          className="px-3 py-1 text-gray-600 hover:bg-gray-100 transition"
                        >
                          -
                        </button>
                        <span className="px-3 py-1 font-medium min-w-[2.5rem] text-center border-x">{item.quantity}</span>
                        <button 
                          onClick={() => handleQuantityChange(item.variantSku, item.quantity + 1)}
                          className="px-3 py-1 text-gray-600 hover:bg-gray-100 transition"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    
                    <div className="col-span-2 text-right font-semibold w-full sm:w-auto flex justify-between sm:block">
                       <span className="sm:hidden text-gray-500 font-normal">Subtotal: </span>
                       S/ {(item.price * item.quantity).toFixed(2)}
                       <button 
                          onClick={() => handleRemove(item.variantSku)} 
                          className="text-red-500 ml-4 hover:text-red-700 hidden sm:inline-block"
                          title="Eliminar"
                        >
                          <span className="material-symbols-outlined align-middle">delete</span>
                        </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:w-80">
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 sticky top-24">
              <h3 className="text-xl font-bold mb-4">Resumen</h3>
              <div className="flex justify-between mb-2 text-gray-600">
                <span>Subtotal</span>
                <span>S/ {total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-4 text-gray-600">
                <span>Envío</span>
                <span>Calculado en el checkout</span>
              </div>
              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between items-end">
                  <span className="font-bold text-lg">Total</span>
                  <span className="font-bold text-2xl">S/ {total.toFixed(2)}</span>
                </div>
              </div>
              <button 
                onClick={() => navigate('/checkout')}
                className="w-full bg-black text-white py-3 rounded-lg font-bold hover:bg-gray-800 transition flex items-center justify-center gap-2"
              >
                Proceder al Pago <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
