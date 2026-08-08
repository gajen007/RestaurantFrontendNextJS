import { createSlice } from '@reduxjs/toolkit'

export const cartSlice = createSlice({
  name: 'cartItems',
  initialState: {
    value: []
  },
  reducers: {
    addToCart: (state, action) => {
        const newItem = action.payload; // Expecting payload to be { itemID: xx, itemCount: xx }
        const existingItemIndex = state.value.findIndex((item:any) => item.itemID === newItem.itemID);
        if (existingItemIndex !== -1) { // Item already exists, update itemCount
          state.value[existingItemIndex].itemCount += newItem.itemCount; // Or just = newItem.itemCount to replace
        } else { // Item doesn't exist, add it to the cart
          state.value.push(newItem);
        }
    },
    removeFromCart: (state, action) => {
        const itemIdToRemove = action.payload; // Expecting payload to be the itemID
        state.value = state.value.filter((item:any) => item.itemID !== itemIdToRemove);
    },
    flushCart: (state) => {
      state.value = [];
    }
  }
})

export const getCartData = state => state.cartItems.value

export const { addToCart, removeFromCart, flushCart } = cartSlice.actions

export default cartSlice.reducer