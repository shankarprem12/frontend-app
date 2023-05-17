import { createSlice, Slice } from "@reduxjs/toolkit";
import { SelectOptionInterface } from "./Slices";
import { api } from "../Api/api";

const initialState: SelectOptionInterface = {
    array: [],
    trainingLocationsArray: [],
    allTrainingLocationsArray: [],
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

        storeTrainingLocations: (state, action) => {
            state.trainingLocationsArray = [
                ...state.trainingLocationsArray,
                action.payload,
            ];
        },

        storeDeleteTrainingLocations: (state, action) => {
            state.trainingLocationsArray = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder.addMatcher(
            api.endpoints.getAcademies.matchFulfilled,
            (state, { payload }) => {
                state.allTrainingLocationsArray = payload.data;
            }
        );
    },
});

export const {
    storeSelectOptionValue,
    storeDeleteSelectItem,
    storeTrainingLocations,
    storeDeleteTrainingLocations,
} = selectOptionSlice.actions;
export default selectOptionSlice.reducer;
