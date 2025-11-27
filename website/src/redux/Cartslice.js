import { createSlice } from "@reduxjs/toolkit";

const storedItems = localStorage.getItem("cartItems");

const initialState = {
  cartitems: storedItems ? JSON.parse(storedItems) : [],
};

const CartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const newItem = action.payload;
      // console.log(newItem, "from redux add")

      const existItem = state.cartitems.find(
        (item) => item.id === newItem.id
      );

      if (existItem) {
        existItem.quantity += newItem.quantity;
      } else {
        state.cartitems.push(newItem);
        // alternatively keep only the essential properties
        // {
        //   id: newItem.id,
        //   name: newItem.name,
        //   img: newItem.img,
        //   des: newItem.des,
        //   price: newItem.price,
        //   foodtype: newItem.foodtype,
        //   quantity: newItem.quantity,
        // }
      }

      localStorage.setItem("cartItems", JSON.stringify(state.cartitems));
    },

    deleteFromCart: (state, action) => {
      state.cartitems = state.cartitems.filter(
        (item) => item.id !== action.payload.id
      );
      localStorage.setItem("cartItems", JSON.stringify(state.cartitems));
    },

    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const itemToUpdate = state.cartitems.find((item) => item.id === id);

      if (itemToUpdate) {
        itemToUpdate.quantity = quantity;
        localStorage.setItem("cartItems", JSON.stringify(state.cartitems));
      }
    },
  },
});

export default CartSlice.reducer;
export const { addToCart, deleteFromCart, updateQuantity } = CartSlice.actions;
