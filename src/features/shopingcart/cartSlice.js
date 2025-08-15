import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    cart: []
}

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addcart: (state, action) => {
            const inventory = state.cart.find((item) => {
                item.id === action.payload.id
            })
            if (inventory) {
                inventory.qyn += 1
            } else {
                state.cart.push({...action.payload, qyn:1})
            }
            console.log(action.payload);
            
            console.log(state.cart);
        },
        removecart: (state, action) => {
            state.cart = state.filter((item) => item.id !== action.payload)
        }
    }
})
export default cartSlice.reducer;
export const { addcart, removecart } = cartSlice.actions;