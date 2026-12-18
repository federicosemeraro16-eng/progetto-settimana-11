import { configureStore } from "@reduxjs/toolkit";

import searchReducer from './searchSlice'
import likedReducer from './likedSlice'
import homeReducer from './homeSlice'
import { loadState, saveState } from "./localStorage";
import playerReducer from './playerSlice'
import recentReducer from './recentSlice'
import { deezerApi } from "./deezerApi";


const preloaded = loadState()


export const store = configureStore({
    reducer: {
        search: searchReducer, 
        liked: likedReducer,
        home: homeReducer,
        player : playerReducer,
        recent: recentReducer,
        [deezerApi.reducerPath] : deezerApi.reducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(deezerApi.middleware),
    preloadedState: preloaded ? { liked: preloaded.liked, recent: preloaded.recent } : undefined,

})

store.subscribe(() => saveState(store.getState()))