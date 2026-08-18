import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface CartItem {
  productId: number;
  variantSku: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
  originalPrice?: number;
  discountAmount?: number;
  promotionNames?: string[];
}

interface CartState {
  sessionId: string;
  items: CartItem[];
}

const getOrCreateSessionId = () => {
  let sessionId = localStorage.getItem('cart_session_id');
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    localStorage.setItem('cart_session_id', sessionId);
  }
  return sessionId;
};

const loadItemsFromStorage = (): CartItem[] => {
  const items = localStorage.getItem('cart_items');
  return items ? JSON.parse(items) : [];
};

const initialState: CartState = {
  sessionId: getOrCreateSessionId(),
  items: loadItemsFromStorage(),
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<CartItem>) => {
      const existingItem = state.items.find((item) => item.variantSku === action.payload.variantSku);
      if (existingItem) {
        existingItem.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }
      localStorage.setItem('cart_items', JSON.stringify(state.items));
    },
    removeItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.variantSku !== action.payload);
      localStorage.setItem('cart_items', JSON.stringify(state.items));
      if (state.items.length === 0) {
        state.sessionId = crypto.randomUUID();
        localStorage.setItem('cart_session_id', state.sessionId);
      }
    },
    updateQuantity: (state, action: PayloadAction<{ variantSku: string; quantity: number }>) => {
      const item = state.items.find((item) => item.variantSku === action.payload.variantSku);
      if (item) {
        item.quantity = action.payload.quantity;
      }
      localStorage.setItem('cart_items', JSON.stringify(state.items));
    },
    clearCart: (state) => {
      state.items = [];
      localStorage.removeItem('cart_items');
      state.sessionId = crypto.randomUUID();
      localStorage.setItem('cart_session_id', state.sessionId);
    },
  },
});

export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions;

export default cartSlice.reducer;
