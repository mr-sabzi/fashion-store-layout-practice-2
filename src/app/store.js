import { configureStore } from "@reduxjs/toolkit";
import logger from "redux-logger";
const store = configureStore({
    reducer:{

    },
    middleware:(getDefaultMiddleWare)=>getDefaultMiddleWare().concat(logger)
})
export default store;