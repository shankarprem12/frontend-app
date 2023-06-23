import { createSlice, Slice } from "@reduxjs/toolkit";
import { AdminSliceInterface } from "./Slices";

const initialState: AdminSliceInterface = {
    playerPreferredSportsArray: [],
};

const adminSlice: Slice = createSlice({
    name: "adminReducer",
    initialState,
    reducers: {
        storePlayerPreferredSportsArray: (state, action) => {
            state.playerPreferredSportsArray = action.payload;
        },
    },
});

export const { storePlayerPreferredSportsArray } = adminSlice.actions;
export default adminSlice.reducer;
