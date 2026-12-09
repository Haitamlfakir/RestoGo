import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios";
import { getLocalDate } from "../../utils/date";

// READ
export const fetchOrders = createAsyncThunk("orders/fetch", async function () {
    const response = await api.get("/orders");
    return response.data
});

// CREATE
export const addOrder = createAsyncThunk("orders/add", async function (order) {
    const response = await api.post("/orders", order);
    return response.data
})

//UPDATE
export const updateOrder = createAsyncThunk("orders/update", async function (order) {
    const response = await api.patch("/orders/" + order.id, order);
    return response.data;
})

//DELETE
export const deleteOrder = createAsyncThunk("orders/delete", async function (id) {
    await api.delete("/orders/" + id)
    return id
})

export const closeOrder = createAsyncThunk("orders/close", async function (order) {
    const response = await api.patch("/orders/" + order.id, { 
        statut: "cloturee",
        dateCloture: getLocalDate()
    });
    await api.patch("/tables/" + order.tableId, { etat: "libre" });
    return response.data;
})

const ordersSlice = createSlice({
    name: "orders",
    initialState: { list: [], status: "idle", error: null},
    reducers: {},
    extraReducers: function (builder) {
        builder.addCase(closeOrder.fulfilled, function (state, action) {
            state.list = state.list.map(function (o) {
                return o.id === action.payload.id ? action.payload : o;
            })
        })
        .addCase(closeOrder.rejected, function (state, action) {
            state.error = action.error.message;
        })
        .addCase(fetchOrders.pending, function (state) {
            state.status = "loading"
            state.error = null
        })
        .addCase(fetchOrders.fulfilled, function (state, action) {
            state.status = "succeeded";
            state.list = action.payload;
        })
        .addCase(fetchOrders.rejected, function (state, action) {
            state.status = "failed";
            state.error = action.error.message;
        })
        .addCase(addOrder.fulfilled, function (state, action) {
            state.list.push(action.payload);
        })
        .addCase(addOrder.rejected, function (state, action) {
            state.error = action.error.message;
        })
        .addCase(updateOrder.fulfilled, function (state, action) {
            state.list = state.list.map(function (o) {
                return o.id === action.payload.id ? action.payload : o;
            })
        })
        .addCase(updateOrder.rejected, function (state, action) {
            state.error = action.error.message;
        })
        .addCase(deleteOrder.fulfilled, function (state, action) {
            state.list = state.list.filter(function (o) {
                return o.id !== action.payload;
            })
        })
        .addCase(deleteOrder.rejected, function (state, action) {
            state.error = action.error.message
        })
    }
})

export default ordersSlice.reducer;