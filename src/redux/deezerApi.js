import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import { baseUrl } from "../config/api"

export const deezerApi = createApi({
  reducerPath: 'deezerApi',
  baseQuery: fetchBaseQuery({ baseUrl }),
  endpoints: (builder) => ({
    getArtistSongs: builder.query({
      query: (name) => `search?q=${encodeURIComponent(name)}`,
      transformResponse: (response) => response.data,
    }),
  }),
})

export const { useGetArtistSongsQuery } = deezerApi