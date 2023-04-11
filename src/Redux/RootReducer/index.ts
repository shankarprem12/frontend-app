import { combineReducers } from "@reduxjs/toolkit";
// import { api } from "../api/api";
import authSlice from "../Slices/AuthSlice";

const RootReducer = combineReducers({
    authSlice,
    //   [api.reducerPath]: api.reducer,
});

export default RootReducer;
