import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "./Redux/Store/Store";
import { openAlert } from "./Redux/Slices/SnackbarSlice";

export const SPACE_BAR = " ";

export const apiRoot = import.meta.env.PROD
    ? "https://apis-sportz.qkkalabs.com/api/v1/"
    : import.meta.env.VITE_API_ROOT;
// export const apiRoot = "http://localhost:3000/api/v1/";

export const scrollToTop = () => window.scrollTo(0, 0);

export const openSnackbarFunction = (
    dispatch: any,
    errorMsg: string,
    severity: string
) => {
    dispatch(
        openAlert({
            message: errorMsg,
            severity: severity,
        })
    );
};

export const baseQuery = fetchBaseQuery({
    baseUrl: apiRoot,
    prepareHeaders: (headers, { getState }) => {
        const token = (getState() as RootState).authSlice.userFirebaseToken;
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
