import { createSlice } from '@reduxjs/toolkit'

export const auth = createSlice({
  name: 'isLoggedIn',
  initialState: {
    value: false
  },
  reducers: {
    login: state => {
      state.value = true
    },
    logout: state => {
      state.value = false
    },
  }
})

export const selectLoginStatus = state => state.isLoggedIn.value

export const { login, logout } = auth.actions

export default auth.reducer