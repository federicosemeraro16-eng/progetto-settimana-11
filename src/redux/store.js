import { configureStore } from "@reduxjs/toolkit";

import searchReducer from './searchSlice'
import likedReducer from './likedSlice'
import homeReducer from './homeSlice'




export const store = configureStore({
    reducer: {
        search: searchReducer, liked: likedReducer, home: homeReducer,
    }

})