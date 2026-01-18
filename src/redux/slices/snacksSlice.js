import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../../services/api";

/* fetch snacks */
export const fetchSnacks = createAsyncThunk(
    "snacks/fetchSnacks",
    async () => {
        const response = await api.get("/snacks");
        return response.data;
    }
);

/* update snack stock */
export const updateSnackStock = createAsyncThunk(
    "snacks/updateSnackStock",
    async ({ snackId, newCount }) => {
        const response = await api.patch(
            `/snacks/${snackId}`,
            { ordersCount: newCount }
        );
        return response.data;
    }
);

//add new snack
export const addNewSnack = createAsyncThunk(
    "snacks/addNewSnack",
    async (snackData) => {
        const res = await api.post("/snacks", snackData);
        return res.data;
    }
);


const snacksSlice = createSlice({
    name: "snacks",
    initialState: {
        snacks: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            /* fetch */
            .addCase(fetchSnacks.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchSnacks.fulfilled, (state, action) => {
                state.loading = false;
                state.snacks = action.payload;
            })
            .addCase(fetchSnacks.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })

            /* update stock*/
            .addCase(updateSnackStock.fulfilled, (state, action) => {
                const updatedSnack = action.payload;
                const index = state.snacks.findIndex(
                    (s) => s.id === updatedSnack.id
                );
                if (index !== -1) {
                    state.snacks[index] = updatedSnack;
                }
            })
            /* add snacks */
            .addCase(addNewSnack.fulfilled, (state, action) => {
                state.snacks.push(action.payload);
            });

    },
});

export default snacksSlice.reducer;
