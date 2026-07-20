import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../../app/store';
import { removeItem } from '../../../features/cart/model/cartSlice';
import { useNavigate } from 'react-router-dom';

export const MiniCart = ({ onClose }: { onClose: () => void }) => {
  const { items } = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleRemove = (variantSku: string) => {
    dispatch(removeItem(variantSku));
  };

  const goToCart = () => {
    navigate('/carrito');
    onClose();
  };

  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="absolute top-16 right-4 w-80 bg-white shadow-xl rounded-lg border border-gray-200 z-50 p-4">
      <div className="flex justify-between items-center border-b pb-2 mb-2">
        <h3 className="text-lg font-semibold text-gray-800">Mi Carrito</h3>
        <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      {items.length === 0 ? (
        <p className="text-gray-500 text-center py-4">Tu carrito está vacío</p>
      ) : (
        <div className="flex flex-col gap-3 max-h-60 overflow-y-auto">
          {items.map((item) => (
            <div key={item.variantSku} className="flex gap-3 items-center">
              <img src={item.imageUrl} alt={item.name} className="w-12 h-12 object-cover rounded" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800 truncate" title={item.name}>{item.name}</p>
                <p className="text-xs text-gray-500">SKU: {item.variantSku}</p>
                <div className="flex justify-between items-center mt-1">
                  <span className="text-sm font-semibold">S/ {item.price.toFixed(2)}</span>
                  <span className="text-xs">Cant: {item.quantity}</span>
                </div>
              </div>
              <button onClick={() => handleRemove(item.variantSku)} className="text-red-500 hover:text-red-700">
                <span className="material-symbols-outlined text-sm">delete</span>
              </button>
            </div>
          ))}
        </div>
      )}

      {items.length > 0 && (
        <div className="mt-4 border-t pt-3">
          <div className="flex justify-between font-bold mb-3">
            <span>Total:</span>
            <span>S/ {total.toFixed(2)}</span>
          </div>
          <button 
            onClick={goToCart}
            className="w-full bg-black text-white py-2 rounded font-medium hover:bg-gray-800 transition"
          >
            Ver Carrito Completo
          </button>
        </div>
      )}
    </div>
  );
};
