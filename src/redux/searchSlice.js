import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { baseUrl } from "../config/api";

export const fetchSearch = createAsyncThunk('search/fetch', async (query, { signal }) => {
    const response = await fetch(`${baseUrl}search?q=${encodeURIComponent(query)}`, { signal })
    if (!response.ok) throw new Error(`Errore nella ricerca: ${response.status}`)
    const json = await response.json()
    return json.data
})

const searchSlice = createSlice({
    name: 'search',
    initialState: { results: [], isLoading: false, errore: null , lastQuery :'' },
    reducers: {},
    extraReducers: (builder) => builder
        .addCase(fetchSearch.pending, (state,action) => {
            state.lastQuery = action.meta.arg
            state.isLoading = true
            state.errore = null
        })
        .addCase(fetchSearch.fulfilled, (state, action) => {
            state.isLoading = false
            state.results = action.payload
        })
        .addCase(fetchSearch.rejected, (state, action) => {
            if (action.meta.aborted) return
            state.isLoading = false
            state.errore = action.error.message
        })
})

export default searchSlice.reducer