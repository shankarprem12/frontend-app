import { createSlice, Slice } from "@reduxjs/toolkit";
import { AdminSliceInterface } from "./Slices";
import { api } from "../Api/api";

const initialState: AdminSliceInterface = {
    userProfileDetails: {},
    playerPreferredSportsArray: [],
    trainingLocationsArray: [],
    sportExpertiseArray: [],
};

const adminSlice: Slice = createSlice({
    name: "adminReducer",
    initialState,
    reducers: {
        storePlayerPreferredSportsArray: (state, action) => {
            state.playerPreferredSportsArray = action.payload;
        },
        storeTrainingLocationsArray: (state, action) => {
            state.trainingLocationsArray = action.payload;
        },
        storeSportExpertiseArray: (state, action) => {
            state.sportExpertiseArray = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder.addMatcher(
            api.endpoints.getSingleUserDetails.matchFulfilled,
            (state, { payload }) => {
                state.userProfileDetails = payload.data;
            }
        );
    },
});

export const {
    storePlayerPreferredSportsArray,
    storeTrainingLocationsArray,
    storeSportExpertiseArray,
} = adminSlice.actions;
export default adminSlice.reducer;
