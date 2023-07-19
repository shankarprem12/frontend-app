import { combineReducers } from "@reduxjs/toolkit";
import { api } from "../Api/api";
import authSlice from "../Slices/AuthSlice";
import modalSlice from "../Slices/ModalSlice";
import adminSlice from "../Slices/AdminSlice";
import sidebarSlice from "../Slices/SideDrawerSlice"
import snackbarSlice from "../Slices/SnackbarSlice";
import selectOptionSlice from "../Slices/SelectOption";
import getUserDetailsSlice from "../Slices/GetUserDetails";

const RootReducer = combineReducers({
    authSlice,
    modalSlice,
    adminSlice,
    sidebarSlice,
    snackbarSlice,
    selectOptionSlice,
    getUserDetailsSlice,
    [api.reducerPath]: api.reducer,
});

export default RootReducer;
