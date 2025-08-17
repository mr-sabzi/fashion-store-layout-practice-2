import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../services/api";

const initialState = {
    loading: false,
    product: [],
    error: false,
    loadingDeatails: false,
    errorDeatails: false,
    productDeatails: {}
}

export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
    const res = await api.get('/products?limit=200')
    console.log(res.data.products);
    return res.data.products
})

export const fetchProductsDeatails = createAsyncThunk('products/fetchProductsDeatails', async (id) => {
    const res = await api.get(`/products/1`)
    console.log(res);
    return res.data

})
console.log(fetchProductsDeatails);

const productSlice = createSlice({
    name: "products",
    initialState,
    extraReducers: (builder) => {
        builder.addCase(fetchProducts.pending, (state) => {
            state.loading = true;
            state.product = []
            state.error = false;
        })
        builder.addCase(fetchProducts.fulfilled, (state, action) => {
            state.loading = false;
            state.product = action.payload;
            state.error = false;
        })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false;
                state.product = []
                state.error = action.payload || action.error.message || "خطای نامعلوم";
            })


            .addCase(fetchProductsDeatails.pending, (state) => {
                state.loadingDeatails = true;
                state.productDeatails = "dhfhfv"
                state.errorDeatails = false;
            })
            .addCase(fetchProductsDeatails.fulfilled, (state, action) => {
                state.loadingDeatails = false;
                state.productDeatails = "fetchProductsDeatails"
                state.errorDeatails = false;
            })
            .addCase(fetchProductsDeatails.rejected, (state, action) => {
                state.loadingDeatails = false;
                state.productDeatails = "fetchProductsDeatails"
                state.errorDeatails = true;
            })
    }
})
export default productSlice.reducer