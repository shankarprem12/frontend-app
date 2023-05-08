import { createSlice, Slice } from "@reduxjs/toolkit";
import { GetUserDetailsInterface } from "./Slices";
import { api } from "../Api/api";

const initialState: GetUserDetailsInterface = {
    userData: {},
    allSports: [],
};

const getUserDetailsSlice: Slice = createSlice({
    name: "getUserDetails",
    initialState,
    reducers: {
        emptyUserData: (state) => {
            state.userData = {};
        },
    },
    extraReducers: (builder) => {
        builder.addMatcher(
            api.endpoints.getUserDetails.matchFulfilled,
            (state, { payload }) => {
                state.userData = payload.data;
            }
        );
        builder.addMatcher(
            api.endpoints.getAllSports.matchFulfilled,
            (state, { payload }) => {
                state.allSports = [...payload.data];
            }
        );
    },
});

export const { emptyUserData } = getUserDetailsSlice.actions;
export default getUserDetailsSlice.reducer;
