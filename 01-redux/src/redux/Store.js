import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./feature/counterslice"

export const store = configureStore({
    reducer: {
        counter: counterReducer
    }
})