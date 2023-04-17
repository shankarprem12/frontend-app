import { createSlice, Slice } from "@reduxjs/toolkit";
import { AuthInterface } from "./Slices";
import { setUserAuthDetailsInLocalStorage } from "../../global";

const initialState: AuthInterface = {
    userType: "",
    userToken: "",
    userMobileNo: "",
    userIsFormFilled: false,

    isUserRegistered: false,
};

const authSlice: Slice = createSlice({
    name: "authReducer",
    initialState,
    reducers: {
        logoutAction: (): AuthInterface => initialState,

        storeAuthToken: (state, action) => {
            setUserAuthDetailsInLocalStorage("userAuthToken", action.payload);
            state.userToken = action.payload;
        },

        storeUserType: (state, action) => {
            setUserAuthDetailsInLocalStorage("userType", action.payload);
            state.userType = action.payload;
        },

        storeIsFormFilled: (state, action) => {
            setUserAuthDetailsInLocalStorage(
                "userIsFormFilled",
                action.payload
            );
            state.userIsFormFilled = action.payload;
        },

        storeUserMobileNo: (state, action) => {
            setUserAuthDetailsInLocalStorage("userMobileNo", action.payload);
            state.userMobileNo = action.payload;
        },

        storeUserRegistered: (state, action) => {
            state.isUserRegistered = action.payload;
        },
    },
});

export const {
    storeAuthToken,
    logoutAction,
    storeUserType,
    storeIsFormFilled,
    storeUserMobileNo,
    storeUserRegistered,
} = authSlice.actions;
export default authSlice.reducer;
