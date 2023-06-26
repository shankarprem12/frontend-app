import { createSlice, Slice } from "@reduxjs/toolkit";
import { AdminSliceInterface } from "./Slices";
import { api } from "../Api/api";

const initialState: AdminSliceInterface = {
    playerPreferredSportsArray: [],
    userProfileDetails: {},
};

const adminSlice: Slice = createSlice({
    name: "adminReducer",
    initialState,
    reducers: {
        storePlayerPreferredSportsArray: (state, action) => {
            state.playerPreferredSportsArray = action.payload;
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

export const { storePlayerPreferredSportsArray } = adminSlice.actions;
export default adminSlice.reducer;
