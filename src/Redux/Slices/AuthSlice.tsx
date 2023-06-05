import { createSlice, Slice } from "@reduxjs/toolkit";
import { AuthInterface } from "./Slices";
import { setUserAuthDetailsInLocalStorage } from "../../global";

const userAuthDetails =
    localStorage.getItem("userAuthDetails") &&
    JSON.parse(localStorage.getItem("userAuthDetails") ?? "");

const initialState: AuthInterface = {
    userType: userAuthDetails?.userType || "",
    userMobileNo: userAuthDetails?.userMobileNo || "",
    userAccessToken: userAuthDetails?.userAccessToken || "",
    userFirebaseToken: userAuthDetails?.userFirebaseToken || "",
    isUserRegistered: false,
    isRefreshRefetching: null,
};

const authSlice: Slice = createSlice({
    name: "authReducer",
    initialState,
    reducers: {
        logoutAction: (state) => {
            state.userType = "";
            state.userMobileNo = "";
            state.userAccessToken = "";
            state.userFirebaseToken = "";
            state.isUserRegistered = false;
        },

        storeUserFirebaseToken: (state, action) => {
            setUserAuthDetailsInLocalStorage(
                "userFirebaseToken",
                action.payload
            );
            state.userFirebaseToken = action.payload;
        },

        storeUserAccessToken: (state, action) => {
            setUserAuthDetailsInLocalStorage("userAccessToken", action.payload);
            state.userAccessToken = action.payload;
        },

        storeUserType: (state, action) => {
            setUserAuthDetailsInLocalStorage("userType", action.payload);
            state.userType = action.payload;
        },

        storeUserMobileNo: (state, action) => {
            setUserAuthDetailsInLocalStorage("userMobileNo", action.payload);
            state.userMobileNo = action.payload;
        },

        storeIsUserRegistered: (state, action) => {
            state.isUserRegistered = action.payload;
        },

        storeIsRefreshRefetching: (state, action) => {
            state.isRefreshRefetching = action.payload;
        },
    },
});

export const {
    storeUserType,
    storeUserMobileNo,
    storeUserAccessToken,
    storeIsUserRegistered,
    storeUserFirebaseToken,
    storeIsRefreshRefetching,
    logoutAction,
} = authSlice.actions;
export default authSlice.reducer;
