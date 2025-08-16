import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    cart: JSON.parse(localStorage.getItem("cart")) || []
}

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addcart: (state, action) => {
            const inventory = state.cart.find((item) => item.id === action.payload.id)
            console.log(inventory);
            if (inventory) {
                inventory.qyn += 1;
                console.log(1);
            } else {
                state.cart.push({ ...action.payload, qyn: 1, color: "yellowc" })
                console.log(2);
            }
            console.log(state.cart);
            console.log(action.payload);
            localStorage.setItem("cart", JSON.stringify(state.cart));
        },
        removecart: (state, action) => {
            state.cart = state.cart.filter((item) => item.id !== action.payload.id)
            localStorage.setItem("cart", JSON.stringify(state.cart));
        },
        decrementnumbercart: (state, action) => {
            const inventory = state.cart.find((item) => item.id === action.payload.id)
            inventory.qyn -= 1
            localStorage.setItem("cart", JSON.stringify(state.cart));

        }

    }
})
export default cartSlice.reducer;
export const { addcart, removecart, decrementnumbercart } = cartSlice.actions;