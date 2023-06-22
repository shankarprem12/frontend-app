import { combineReducers } from "@reduxjs/toolkit";
import { api } from "../Api/api";
import authSlice from "../Slices/AuthSlice";
import modalSlice from "../Slices/ModalSlice";
import adminSlice from "../Slices/AdminSlice";
import snackbarSlice from "../Slices/SnackbarSlice";
import selectOptionSlice from "../Slices/SelectOption";
import getUserDetailsSlice from "../Slices/GetUserDetails";

const RootReducer = combineReducers({
    authSlice,
    modalSlice,
    adminSlice,
    snackbarSlice,
    selectOptionSlice,
    getUserDetailsSlice,
    [api.reducerPath]: api.reducer,
});

export default RootReducer;
