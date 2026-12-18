import { createSlice } from "@reduxjs/toolkit"
import { playQueue } from "./playerSlice"

const recentSlice = createSlice({
  name: 'recent',
  initialState: [],
  reducers: {},
  extraReducers: (builder) => builder
    .addCase(playQueue, (state, action) => {
      const song = action.payload.queue[action.payload.index]
      const filtered = state.filter((item) => item.id !== song.id)
      return [song, ...filtered].slice(0, 6)
    })
})

export default recentSlice.reducer