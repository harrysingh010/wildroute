import { configureStore } from "@reduxjs/toolkit";
import counterReducer from '../Slice/counterSlice';
export const Store = configureStore({
    reducer: {
        counter: counterReducer,
    },
});