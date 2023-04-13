import { combineReducers } from "@reduxjs/toolkit";
import authSlice from "../Slices/AuthSlice";
import { api } from "../Api/api";

const RootReducer = combineReducers({
    authSlice,
    [api.reducerPath]: api.reducer,
});

export default RootReducer;
