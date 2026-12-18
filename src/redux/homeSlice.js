import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { baseUrl } from "../config/api";

const CATEGORIES = ['rock', 'pop', 'hip hop']

export const fetchHome = createAsyncThunk('home/fetch', async () => {
  const results = await Promise.allSettled(
    CATEGORIES.map(async (category) => {
      const response = await fetch(`${baseUrl}search?q=${encodeURIComponent(category)}`)
      if (!response.ok) throw new Error(`Errore nel caricamento : ${response.status}`)
      const data = await response.json()
      return { title: category, songs: data.data.slice(0, 4) }
    })
  )
  const sections = results
    .filter((result) => result.status === "fulfilled")
    .map((result) => result.value)
  if (sections.length === 0) throw new Error('Impossibile caricare la Home')
  return sections
})

const homeSlice = createSlice({
  name: 'home',
  initialState: { sections: [], isLoading: false, errore: null },
  reducers: {},
  extraReducers: (builder) => builder
    .addCase(fetchHome.pending, (state) => {
      state.isLoading = true
      state.errore = null
    })
    .addCase(fetchHome.fulfilled, (state, action) => {
      state.isLoading = false
      state.sections = action.payload
    })
    .addCase(fetchHome.rejected, (state, action) => {
      state.isLoading = false
      state.errore = action.error.message
    })
})

export default homeSlice.reducer