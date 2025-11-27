import { configureStore } from "@reduxjs/toolkit";
import CartSlice from './Cartslice.js';
import CakeBuilderSlice from './cakeBuilderSlice.js'; // newly added slice

export const store = configureStore({
    reducer: {
        cart: CartSlice,
        cakeBuilder: CakeBuilderSlice, // added reducer for custom cake builder
    },
});
