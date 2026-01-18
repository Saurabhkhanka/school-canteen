import { configureStore } from "@reduxjs/toolkit";
import studentsReducer from "./slices/studentsSlice";
import snacksReducer from "./slices/snacksSlice";
import ordersReducer from "./slices/ordersSlice";

export const store = configureStore({
    reducer: {
        students: studentsReducer,
        snacks: snacksReducer,
        orders: ordersReducer,
    },
});
