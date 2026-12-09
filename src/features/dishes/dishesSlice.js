import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";

export const categories = ["entrées", "plats", "desserts", "boissons"];
export const categoryLabels = {
    "entrées": "Starters",
    plats: "Main courses",
    desserts: "Desserts",
    boissons: "Drinks",
};

// READ
export const fetchDishes = createAsyncThunk("dishes/fetch", async function () {
    const response = await api.get("/dishes");
    return response.data;
});

// CREATE
export const addDish = createAsyncThunk("dishes/add", async function (dish) {
    const response = await api.post("/dishes", dish);
    return response.data;
});

// UPDATE
export const updateDish = createAsyncThunk("dishes/update", async function (dish) {
    const response = await api.patch("/dishes/" + dish.id, dish);
    return response.data;
});

// DELETE
export const deleteDish = createAsyncThunk("dishes/delete", async function (id) {
    await api.delete("/dishes/" + id);
    return id;
});

const dishesSlice = createSlice({
    name: "dishes",
    initialState: { list: [], status: "idle", error: null },
    reducers: {},
    extraReducers: function (builder) {
        builder
            .addCase(fetchDishes.pending, function (state) {
                state.status = "loading";
                state.error = null;
            })
            .addCase(fetchDishes.fulfilled, function (state, action) {
                state.status = "succeeded";
                state.list = action.payload;
            })
            .addCase(fetchDishes.rejected, function (state, action) {
                state.status = "failed";
                state.error = action.error.message;
            })
            .addCase(addDish.fulfilled, function (state, action) {
                state.list.push(action.payload);
            })
            .addCase(addDish.rejected, function (state, action) {
                state.error = action.error.message;
            })
            .addCase(updateDish.fulfilled, function (state, action) {
                state.list = state.list.map(function (d) {
                    return d.id === action.payload.id ? action.payload : d;
                });
            })
            .addCase(updateDish.rejected, function (state, action) {
                state.error = action.error.message;
            })
            .addCase(deleteDish.fulfilled, function (state, action) {
                state.list = state.list.filter(function (d) {
                    return d.id !== action.payload;
                });
            })
            .addCase(deleteDish.rejected, function (state, action) {
                state.error = action.error.message;
            });
    }
});

export default dishesSlice.reducer;