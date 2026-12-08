import { configureStore } from "@reduxjs/toolkit";
import ordersReducer from "../features/orders/orderSlice";
import dishesReducer from "../features/dishes/dishesSlice";
import tablesReducer from "../features/tables/tablesSlice";

export const store = configureStore({
    reducer: {
        orders: ordersReducer,
        dishes: dishesReducer,
        tables:tablesReducer,
    }
})