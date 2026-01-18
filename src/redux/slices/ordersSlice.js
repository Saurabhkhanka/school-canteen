import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../../services/api";


/* create order */
export const createOrder = createAsyncThunk(
    "orders/createOrder",
    async (orderData) => {
        const res = await api.post(`/orders`, orderData);
        return res.data;
    }
);

/* fetch orders */
export const fetchOrders = createAsyncThunk(
    "orders/fetchOrders",
    async () => {
        const res = await api.get(`/orders`);
        return res.data;
    }
);

const ordersSlice = createSlice({
    name: "orders",
    initialState: {
        orders: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            // create order
            .addCase(createOrder.pending, (state) => {
                state.loading = true;
            })
            .addCase(createOrder.fulfilled, (state, action) => {
                state.loading = false;
                state.orders.push(action.payload);
            })
            .addCase(createOrder.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })

            // fetch orders
            .addCase(fetchOrders.fulfilled, (state, action) => {
                state.orders = action.payload;
            });
    },
});

export default ordersSlice.reducer;
