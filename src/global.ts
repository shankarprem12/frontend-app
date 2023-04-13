import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "./Redux/Store/Store";

export const SPACE_BAR = " ";

export const apiRoot = import.meta.env.REACT_APP_API_ROOT;

export const baseQuery = fetchBaseQuery({
    baseUrl: apiRoot,
    prepareHeaders: (headers, { getState }) => {
        const token = (getState() as RootState).authSlice.userToken;
        if (token) {
            headers.set("AuthorizationToken", token);
        }
        return headers;
    },
});

