import { createSlice, Slice } from "@reduxjs/toolkit";
import { AuthInterface } from "./Slices";

const initialState: AuthInterface = {
    userToken: null,
    welcomeUser: "",
};

const authSlice: Slice = createSlice({
    name: "authReducer",
    initialState,
    reducers: {
        logoutAction: (): AuthInterface => initialState,
        storeLoginToken: (state, action) => {
            state.userToken = action.payload;
        },
        storeWelcomeUser: (state, action) => {
            state.welcomeUser = action.payload;
        },
    },
});

export const { storeWelcomeUser, storeLoginToken, logoutAction } =
    authSlice.actions;
export default authSlice.reducer;
