import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    cart: []
}

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addcart: (state, action) => {
            state.cart.find((item))
        },
        removecart: (state, action) => {
            state.cart = state.filter((item) => item.id !== action.payload)
        }
    }
})
export default cartSlice.reducer;
export const { addcart, removecart } = cartSlice.actions;