import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../services/api";

const initialState = {
    loading: false,
    product: [],
    error: false
}

export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
    const res = await api.get('/products?limit=200')
    console.log(res.data.products);
    return res.data.products
})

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
          });
    }
})
export default productSlice.reducer