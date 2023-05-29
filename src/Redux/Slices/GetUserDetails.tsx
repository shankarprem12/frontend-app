import { createSlice, Slice } from "@reduxjs/toolkit";
import { GetUserDetailsInterface } from "./Slices";
import { api } from "../Api/api";

const initialState: GetUserDetailsInterface = {
    userData: {},
    allSports: [],
    userTabination: "",
};

const getUserDetailsSlice: Slice = createSlice({
    name: "getUserDetails",
    initialState,
    reducers: {
        emptyUserData: (state) => {
            state.userData = {};
        },
        setUserTabination: (state, action) => {
            state.userTabination = action.payload;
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

export const { emptyUserData, setUserTabination } = getUserDetailsSlice.actions;
export default getUserDetailsSlice.reducer;
