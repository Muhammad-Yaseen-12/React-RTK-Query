import { configureStore } from '@reduxjs/toolkit'
import { usersApi } from '../reducers/usersSlice'

export const store = configureStore({
    reducer: {
        [usersApi.reducerPath]: usersApi.reducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(usersApi.middleware),
})
console.log(usersApi.reducerPath);
