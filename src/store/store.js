import { configureStore } from '@reduxjs/toolkit'
import ProductSlice from '../reducers/product'

export const store = configureStore({
  reducer: {
    ProductSlice2:ProductSlice
  },
})  