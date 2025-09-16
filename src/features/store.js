import { configureStore } from '@reduxjs/toolkit'
import authReducer from './authSlice'
import quotesReducer from './quotesSlice'


const store = configureStore({
reducer: {
auth: authReducer,
quotes: quotesReducer
}
})


export default store