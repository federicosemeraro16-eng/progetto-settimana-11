import { createSlice } from "@reduxjs/toolkit"

const playerSlice = createSlice({
  name: 'player',
  initialState: { queue: [], currentIndex: -1 },
  reducers: {
    playQueue: (state, action) => {
      state.queue = action.payload.queue
      state.currentIndex = action.payload.index
    },
    nextSong: (state) => {
      if (state.currentIndex < state.queue.length - 1) state.currentIndex += 1
    },
    previousSong: (state) => {
      if (state.currentIndex > 0) state.currentIndex -= 1
    },
  },
})

export const { playQueue, nextSong, previousSong } = playerSlice.actions
export default playerSlice.reducer 