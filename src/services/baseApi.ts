import { createApi, fetchBaseQuery, } from "@reduxjs/toolkit/query"
import { BASE_URL } from "@/lib/constants"
import type { RootState } from "@store"


export const baseApi = createApi({
    reducerPath: 'api',
    tagTypes: ['User'],
    baseQuery: fetchBaseQuery({
        baseUrl: BASE_URL,
        prepareHeaders: (headers, { getState }) => {
            const token = (getState as RootState).auth.token
            if (token) {
                headers.set('authorization', `Bearer ${token}`)
            }
            return headers
        }
    }),
    endpoints: (builder) => ({})
})