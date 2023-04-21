import { combineReducers } from "@reduxjs/toolkit";
import selectOptionSlice from "../Slices/SelectOption";
import snackbarSlice from "../Slices/SnackbarSlice";
import authSlice from "../Slices/AuthSlice";
import { api } from "../Api/api";

const RootReducer = combineReducers({
    authSlice,
    snackbarSlice,
    selectOptionSlice,
    [api.reducerPath]: api.reducer,
});

export default RootReducer;
