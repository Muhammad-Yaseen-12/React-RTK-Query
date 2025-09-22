import { createApi } from '@reduxjs/toolkit/query/react'
import { fetchBaseQuery } from '@reduxjs/toolkit/query'

export const usersApi = createApi({
  reducerPath: 'usersApi',
    baseQuery: fetchBaseQuery({
      baseUrl:"https://fakestoreapi.com/"
    }),
    endpoints:(build=>({
      getUsers:build.query({
        query:()=>"/users",
        
      }),
      getProducts: build.query({
      query: () => "/products"
    })
    }))


})
export const { useGetUsersQuery,useGetProductsQuery } = usersApi

