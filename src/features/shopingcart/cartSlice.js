import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    cart:[]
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
                state.cart.push({...action.payload, qyn:1 , color:"#0F82D3"})
                console.log(2);
            }
            console.log(state.cart);
            console.log(action.payload);
            // localStorage.setItem("username", );
        },
        removecart: (state, action) => {
            state.cart = state.filter((item) => item.id !== action.payload)
        }
    }
})
export default cartSlice.reducer;
export const { addcart, removecart } = cartSlice.actions;