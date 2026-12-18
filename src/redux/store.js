import { configureStore } from "@reduxjs/toolkit";
import preferredReducer from './preferredSlice'




export const store = configureStore({
    reducer : {preferred : preferredReducer}
})