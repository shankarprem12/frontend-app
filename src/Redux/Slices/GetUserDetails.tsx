import { createSlice, Slice } from "@reduxjs/toolkit";
import { GetUserDetailsInterface } from "./Slices";
import { api } from "../Api/api";

const initialState: GetUserDetailsInterface = {
    userData: {},
    allSports: [],
    userTabination: "",
    userLocation: {
        formattedAddress: "",
        lat: 0,
        long: 0,
    },
    isUserOn404Page: false,
    isErrorFetchingSports: false,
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
        setUserLocation: (state, action) => {
            state.userLocation = action.payload;
            localStorage.setItem(
                "userLocation",
                JSON.stringify({
                    formattedAddress: action.payload.formattedAddress,
                    lat: action.payload.lat,
                    long: action.payload.long,
                })
            );
        },
        setIsUserOn404Page: (state, action) => {
            state.isUserOn404Page = action.payload;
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
        builder.addMatcher(
            api.endpoints.getAllSports.matchRejected,
            (state) => {
                state.isErrorFetchingSports = true;
            }
        );
    },
});

export const {
    emptyUserData,
    setUserLocation,
    setUserTabination,
    setIsUserOn404Page,
} = getUserDetailsSlice.actions;
export default getUserDetailsSlice.reducer;
