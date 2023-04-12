import { createSlice, Slice } from "@reduxjs/toolkit";
import { AuthInterface } from "./Slices";

const initialState: AuthInterface = {
    userToken: null,
    userType: null,
};

const authSlice: Slice = createSlice({
    name: "authReducer",
    initialState,
    reducers: {
        logoutAction: (): AuthInterface => initialState,
        storeLoginToken: (state, action) => {
            state.userToken = action.payload;
        },
        storeUserType: (state, action) => {
            state.userType = action.payload;
        },
    },
});

export const { storeLoginToken, logoutAction, storeUserType } =
    authSlice.actions;
export default authSlice.reducer;
