// redux/cakeBuilderSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  base: "",
  layers: [],
  decorations: [],
  message: "",
  price: 0, // total price of custom cake
};

const cakeBuilderSlice = createSlice({
  name: "cakeBuilder",
  initialState,
  reducers: {
    setBase: (state, action) => {
      state.base = action.payload;
    },

    // Toggle layer: add if not exists, remove if exists
    toggleLayer: (state, action) => {
      const layer = action.payload;
      if (state.layers.includes(layer)) {
        state.layers = state.layers.filter((l) => l !== layer);
      } else {
        state.layers.push(layer);
      }
    },

    // Toggle decoration: add if not exists, remove if exists
    toggleDecoration: (state, action) => {
      const decoration = action.payload;
      if (state.decorations.includes(decoration)) {
        state.decorations = state.decorations.filter((d) => d !== decoration);
      } else {
        state.decorations.push(decoration);
      }
    },

    setMessage: (state, action) => {
      state.message = action.payload;
    },

    setPrice: (state, action) => {
      state.price = action.payload;
    },

    resetCake: () => initialState,
  },
});

export const { setBase, toggleLayer, toggleDecoration, setMessage, setPrice, resetCake } =
  cakeBuilderSlice.actions;

export default cakeBuilderSlice.reducer;
