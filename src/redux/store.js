import { configureStore } from "@reduxjs/toolkit";

import searchReducer from './searchSlice'
import likedReducer from './likedSlice'
import homeReducer from './homeSlice'
import { loadState, saveState } from "./localStorage";
import playerReducer from './playerSlice'


const preloaded = loadState()


export const store = configureStore({
    reducer: {
        search: searchReducer, 
        liked: likedReducer,
        home: homeReducer,
        player : playerReducer
    },
    preloadedState: preloaded ? { liked: preloaded.liked } : undefined,

})

store.subscribe(() => saveState(store.getState()))