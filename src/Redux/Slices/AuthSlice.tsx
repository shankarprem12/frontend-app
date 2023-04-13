import { createSlice, Slice } from "@reduxjs/toolkit";
import { AuthInterface } from "./Slices";

const initialState: AuthInterface = {
    userToken: null,
    userType: null,
    userIsRegistered: false,
};

const authSlice: Slice = createSlice({
    name: "authReducer",
    initialState,
    reducers: {
        logoutAction: (): AuthInterface => initialState,
        storeAuthToken: (state, action: any) => {
            state.userToken = action.payload;
        },
        storeUserType: (state, action) => {
            state.userType = action.payload;
        },
        storeIsRegistered: (state, action) => {
            localStorage.setItem(
                "userIsRegistered",
                JSON.stringify(action.payload)
            );
            state.userIsRegistered = action.payload;
        },
    },
});

export const {
    storeAuthToken,
    logoutAction,
    storeUserType,
    storeIsRegistered,
} = authSlice.actions;
export default authSlice.reducer;
