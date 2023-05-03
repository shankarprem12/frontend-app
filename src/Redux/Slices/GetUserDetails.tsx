import { createSlice, Slice } from "@reduxjs/toolkit";
import { GetUserDetailsInterface } from "./Slices";
import { api } from "../Api/api";

const initialState: GetUserDetailsInterface = {
    userData: {},
};

const getUserDetailsSlice: Slice = createSlice({
    name: "getUserDetails",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addMatcher(
            api.endpoints.getUserDetails.matchFulfilled,
            (state, { payload }) => {
                state.userData = payload.data;
            }
        );
    },
});

export default getUserDetailsSlice.reducer;
