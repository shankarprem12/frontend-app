import { createSlice, Slice } from "@reduxjs/toolkit";
import { SelectOptionInterface } from "./Slices";

const initialState: SelectOptionInterface = {
    array: [],
};

const selectOptionSlice: Slice = createSlice({
    name: "selectOptionReducer",
    initialState,
    reducers: {
        storeSelectOptionValue: (state, action) => {
            state.array = [...state.array, action.payload];
        },

        storeDeleteSelectItem: (state, action) => {
            state.array = action.payload;
        },
    },
});

export const { storeSelectOptionValue, storeDeleteSelectItem } =
    selectOptionSlice.actions;
export default selectOptionSlice.reducer;
