import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cart: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const item = action.payload;
      const exisitngItem = state.cart.find(
        (cartItem) => cartItem.id === item.id
      );

      if (exisitngItem) {
        exisitngItem.quantity++;
      } else {
        state.cart.push({ ...item, quantity: 1 });
      }
    },
    deleteCart(state, action) {
      state.cart = state.cart.filter((item) => item.id !== action.payload);
    },
    deleteAll(state) {
      state.cart = [];
    },
    increaseQuantity(state, action) {
      const item = state.cart.find(
        (cartItem) => cartItem.id === action.payload
      );
      if (item) {
        item.quantity++;
      }
    },
    decreaseQuantity(state, action) {
      const item = state.cart.find(
        (cartItem) => cartItem.id === action.payload
      );

      if (!item) return;

      if (item.quantity === 1) {
        state.cart = state.cart.quantity = 1;
      } else {
        item.quantity--;
      }
    },
  },
});

export const cart = (state) => state.cart.cart;
export default cartSlice.reducer;
export const {
  addToCart,
  deleteCart,
  deleteAll,
  increaseQuantity,
  decreaseQuantity,
} = cartSlice.actions;
