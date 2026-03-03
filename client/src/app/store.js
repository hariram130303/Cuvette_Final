import { configureStore } from '@reduxjs/toolkit'
import apiReducer from '../features/api/apiSlice'

// Configure store: keep it minimal and add dev tools only in development
const store = configureStore({
  reducer: {
    api: apiReducer,
  },
  devTools: process.env.NODE_ENV !== 'production',
})

export default store
