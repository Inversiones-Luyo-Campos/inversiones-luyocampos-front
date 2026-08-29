import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { clearCart } from '../../../features/cart/model/cartSlice';

export const CheckoutSuccessPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(clearCart());
  }, [dispatch]);

  return (
    <div className="container mx-auto px-4 py-16 max-w-2xl text-center overflow-hidden">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-green-100 flex flex-col items-center">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
          <span className="material-symbols-outlined text-4xl">check_circle</span>
        </div>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-4">¡Pago Exitoso!</h1>
        <p className="text-gray-600 mb-8 text-lg">
          Tu orden ha sido procesada correctamente. Hemos enviado un correo de confirmación con los detalles de tu compra.
        </p>
        
        <div className="flex gap-4">
          <button 
            onClick={() => navigate('/profile/orders')}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition"
          >
            Ver mis pedidos
          </button>
          <button 
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition"
          >
            Seguir Comprando
          </button>
        </div>
      </div>
    </div>
  );
};
