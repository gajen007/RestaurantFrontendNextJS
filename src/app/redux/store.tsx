import { configureStore } from '@reduxjs/toolkit'
import authReducer from './auth'
import cartReducer from './cartSlice'

export default configureStore({
  reducer: {
    isLoggedIn: authReducer,
    cartItems: cartReducer
  }
})