import {createSlice,createAsyncThunk} from"@reduxjs/toolkit";
const API_URL = "https://localhost:3001/dishes";
export const CATEGORIES=["Entree","Plat","Dessert","Boisson"];

const request = async (url, options) => {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error("Erreur serveur (${res.status})");
  return res.status === 204? null : res.json();
};

export const fetchDishes = createAsyncThunk("dishes/fetch", async (_, { rejectWithValue }) => {
  try {
    return await request(API_URL);
  } catch (e) {
    return rejectWithValue(e.message);
  }
});

export const addDish = createAsyncThunk("dishes/add", async (dish, { rejectWithValue }) => {
  try {
    return await request(API_URL, { method: "POST", body: JSON.stringify(dish) });
  } catch (e) {
    return rejectWithValue(e.message);
  }
});

export const updateDish = createAsyncThunk("dishes/update", async (dish, { rejectWithValue }) => {
  try {
    return await request(`${API_URL}/${dish.id}`, { method: "PATCH", body: JSON.stringify(dish) });
  } catch (e) {
    return rejectWithValue(e.message);
  }
});

export const deleteDish = createAsyncThunk("dishes/delete" , async(id,{rejectWithValue}) => {
    try{
        await request('${API_URL}/${id}' , {method: "DELETE"});
        return id;
    } catch (e) {
        return rejectWithValue(e.message);
    } 
});

const dishesSlice = createSlice ({
    name: "dishes",
    initialState: {items: [], status: "idle", error: null }, reducers:[],
    extraReducers: (builder) => {
        builder 
        .addCase(fetchDishes.pending, (state) => {
            state.status = "loading" ;
            state.error = null;
        })
        .addCase(fetchDishes.fulfilled, (state, action)=> {
            state.status = "succeded";
            state.items = action.payload;
        })
        .addCase(fetchDishes.rejected, (state, action)=>{
            state.status = "failed";
            state.error = action.payload || action.error.message;
        })
        .addCase(addDish.fulfilled,(state, action)=>{
            state.items.push(action.payload);
        })
        .addCase(updateDish.fulfilled,(state, action)=>{
            const i = state.items.findIndex((d)=> d.id === action.payload.id);
            if (i !== -1) state.items[i] = action.payload;
        })
        addCase(deleteDish.fulfilled, (state, action)=>{
            state.items = state.items.filter((d) => d.id !== action.payload);
        })
        addMatcher(
            (a) => ["dishes/add/rejected","dishes/update/rejected","dishes/delete/rejected"].includes(a.type),
            (state, action) =>{
                state.error = action.payload || action.error.message;
            }
        );
    },
});
    export const selectDishes = (state) => state.dishes.items;
    export const selectDishesStatus = (state) => state.dichses.status;
    export const selectDishesError = (state) => state.dishes.error;
    export default dishesSlice.reducer;