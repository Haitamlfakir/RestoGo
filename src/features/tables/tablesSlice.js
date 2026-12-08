import { createSlice, createAsyncThunk} from "@reduxjs/toolkit";
import api  from "../../api/axios";

export const fetchTables = createAsyncThunk("tables/fetch", async function () {
    const response = await api.get("/tables");
    return response.data;
});

export const addTable = createAsyncThunk("tables/add", async function (table) {
    const response = await api.post("/tables", { status: "libre", ...table });
    return response.data;
});

export const updateTable = createAsyncThunk("tables/update", async function (table) {
    const response = await api.patch("/tables/" + table.id, table);
    return response.data;
});

export const deleteTable = createAsyncThunk("table/delete",async function (id){
    await api.delete("/tables/" + id);
    return id;
});


const tablesSlice = createSlice({
    name: "tables",
    initialState: { list: [], status: "idle", error: null },
    reducers: {},
    extraReducers: function (builder) {
        builder
            .addCase(fetchTables.pending, function (state) {
                state.status = "loading";
                state.error = null;
            })
            .addCase(fetchTables.fulfilled, function (state, action) {
                state.status = "succeeded";
                state.list = action.payload;
            })
            .addCase(fetchTables.rejected, function (state, action){
                state.status = "failed";
                state.error = action.error.message;
            })
                 .addCase(updateTable.fulfilled, function (state, action) {
                state.list = state.list.map(function (t) {
                    return t.id === action.payload.id ? action.payload : t;
                });
            })
            .addCase(updateTable.rejected, function (state, action) {
                state.error = action.error.message;
            })
            .addCase(deleteTable.fulfilled, function (state, action) {
                state.list = state.list.filter(function (t) {
                    return t.id !== action.payload;
                });
            })
            .addCase(deleteTable.rejected, function (state, action) {
                state.error = action.error.message;
            });
    }
});

export default tablesSlice.reducer;