import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "./Redux/Store/Store";

export const SPACE_BAR = " ";

// export const apiRoot = import.meta.env.REACT_APP_API_ROOT;
export const apiRoot = "http://localhost:3000/api/v1/";
// export const apiRoot = "https://apis-sportz.qkkalabs.com/api/v1/";

export const scrollToTop = () => window.scrollTo(0, 0);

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

export const setUserAuthDetailsInLocalStorage = (
    key: string,
    value: string | boolean
) => {
    const obj: any =
        localStorage.getItem("userAuthDetails") &&
        JSON.parse(localStorage.getItem("userAuthDetails") ?? "");
    localStorage.setItem(
        "userAuthDetails",
        JSON.stringify({ ...obj, [key]: value })
    );
};
