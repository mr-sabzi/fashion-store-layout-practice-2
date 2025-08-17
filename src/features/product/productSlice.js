import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../services/api";

const initialState = {
    loading: false,
    product: [],
    error: false,

    loadingDeatails: false,
    errorDeatails: false,
    productDeatails: {},

    loadingsmilarDeatails: false,
    errorsmilarDeatails: false,
    productsmilarDeatails: []
}

export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
    const res = await api.get('/products?limit=200')
    console.log(res.data.products);
    return res.data.products
})

export const fetchProductsDeatails = createAsyncThunk('products/fetchProductsDeatails', async (id) => {
    const res = await api.get(`/products/${id}`)
    console.log(res);
    return res.data
    
})

export const fetchsmilarProductsDeatails = createAsyncThunk('products/fetchSmilarProductsDeatails', async (category) => {
    const res = await api.get(`/products/category/${category}`)
    console.log(res);
    return res.data.products;
    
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
                state.productDeatails = {}
                state.errorDeatails = false;
            })
            .addCase(fetchProductsDeatails.fulfilled, (state, action) => {
                state.loadingDeatails = false;
                state.productDeatails = action.payload
                state.errorDeatails = false;
            })
            .addCase(fetchProductsDeatails.rejected, (state, action) => {
                state.loadingDeatails = false;
                state.productDeatails = {}
                state.errorDeatails = action.payload || action.error.message || "خطای نامعلوم";
            })


            .addCase(fetchsmilarProductsDeatails.pending, (state) => {
                state.loadingsmilarDeatails = true;
                state.productsmilarDeatails = [];
                state.errorsmilarDeatails = false;
            })
            .addCase(fetchsmilarProductsDeatails.fulfilled, (state, action) => {
                state.loadingsmilarDeatails = false;
                state.productsmilarDeatails = action.payload || [];
                state.errorsmilarDeatails = false;
            })
            .addCase(fetchsmilarProductsDeatails.rejected, (state, action) => {
                state.loadingsmilarDeatails = false;
                state.productsmilarDeatails = [];
                state.errorsmilarDeatails = action.payload || action.error.message || "خطای نامعلوم";
            })
    }
})
export default productSlice.reducer
