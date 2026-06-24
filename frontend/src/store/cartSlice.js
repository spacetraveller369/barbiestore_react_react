import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    totalPrice: 0,
  },
  reducers: {
    addItem: (state, action) => {
      const product = action.payload;
      const existingItem = state.items.find(item => item.id === product.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...product, quantity: 1 });
      }

      state.totalPrice = state.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    },
 clearCart: (state) => {
      state.items = [];
      state.totalPrice = 0;
    }
  },
});

export const { addItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;