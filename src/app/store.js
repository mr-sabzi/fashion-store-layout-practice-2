import { configureStore } from "@reduxjs/toolkit";
import logger from "redux-logger";
import productSlice from "../features/product/productSlice"
import cartSlice from "../features/shopingcart/cartSlice"
const store = configureStore({
    reducer:{
        product : productSlice,
        shopingcart : cartSlice,

    },
    middleware:(getDefaultMiddleWare)=>getDefaultMiddleWare().concat(logger)
})
export default store;