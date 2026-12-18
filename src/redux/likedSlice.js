import { createSlice } from "@reduxjs/toolkit"

const likedSlice = createSlice({
  name: 'liked',
  initialState: [],
  reducers: {
    toggleLike: (state, action) => {
      const index = state.findIndex((song) => song.id === action.payload.id)
      if (index === -1) state.push(action.payload)
      else state.splice(index, 1)
    },
    clearLiked: () => [],
  },
})

export const { toggleLike, clearLiked } = likedSlice.actions
export default likedSlice.reducer