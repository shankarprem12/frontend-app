import {
    FetchArgs,
    BaseQueryFn,
    fetchBaseQuery,
    FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";

import {
    logoutAction,
    storeIsRefreshRefetching,
    storeUserAccessToken,
} from "./Redux/Slices/AuthSlice";
import Urls from "./utils/Urls";
import Days from "./utils/Days";
import UserRoles from "./utils/UserRoles";

import { auth } from "./Lib/firebase";
import { RootState } from "./Redux/Store/Store";
import { AuthInterface } from "./Redux/Slices/Slices";
import { openAlert } from "./Redux/Slices/SnackbarSlice";
import { emptyUserData } from "./Redux/Slices/GetUserDetails";
import { setShowAdminModal, setShowModal } from "./Redux/Slices/ModalSlice";

export const SPACE_BAR = " ";
export const typePdf = "application/pdf";
export const BATCH_ENROL_MESSAGE = "You have been enrolled for this Batch.";
export const BATCH_CREATED_MESSAGE =
    "Your batch has been created successfully.";

// .env.development VARIABLES
export const apiRoot = import.meta.env.VITE_API_ROOT;
export const RAZORPAY_KEY = import.meta.env.VITE_RAZORPAY_KEY;
export const GOOGLE_LOCATION_API_KEY = import.meta.env.VITE_GOOGLE_KEY;
export const ACCEPT_IMAGE_TYPE = "image/png, image/jpeg, image/webp";

export const DEFAULT_LATITUDE = import.meta.env.VITE_LATITUDE;
export const DEFAULT_LONGITUDE = import.meta.env.VITE_LONGITUDE;
export const DEFAULT_FORMATTED_ADDRESS = import.meta.env.VITE_FORMATTED_ADDRESS;

export const days = [
    Days.MONDAY,
    Days.TUESDAY,
    Days.WEDNESDAY,
    Days.THURSDAY,
    Days.FRIDAY,
    Days.SATURDAY,
    Days.SUNDAY,
];

// FUNCTION TO SCROOL TO TOP
export const scrollToTop = () => window.scrollTo(0, 0);

// THIS FUNCTION WILL HELP TO CHECK BATCH DAYS LENGTH AND CHANGE IN UI OF CARDS
export const shouldDecreaseSize = (days: any[]) => {
    if (screen.width < 465 && days.length >= 4) {
        return true;
    } else return false;
};

// CHECKS THE LENGTH OF AN OBJECT
export const checkObjectLength = (obj: any) => {
    if (Object.keys(obj).length) return true;
    else return false;
};

// CONVERTS NUMBER INTO RUPEES VALUE LIKE "1K, 20K, 2M, etc."
// export const numberFormatter = (num: number) => {
//     if (num >= 1000000000) {
//         return (num / 1000000000).toFixed(1).replace(/\.0$/, "") + "G";
//     }
//     if (num >= 1000000) {
//         return (num / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
//     }
//     if (num >= 1000) {
//         return (num / 1000).toFixed(1).replace(/\.0$/, "") + "K";
//     }
//     return String(num);
// };

export const formatNumberToRupees = (amount: any) => {
    const numberString = String(amount);
    const parts = [];
    for (let i = numberString.length; i > 0; i -= 3) {
        parts.unshift(numberString.slice(Math.max(i - 3, 0), i));
    }
    return parts.join(",");
};

// RETURNS ARRAY OF DAYS WITHOUT EMPTY TIME SLOTS
export function getDaysWithNonEmptyArray(obj: any) {
    return Object.entries(obj)
        .filter(([day, array]: any) => array.length > 0)
        .map(([day, array]) => day);
}

// GLOBAL VARIABLES
export const MY_SESSION = "my session";
export const PROFILE = "profile";
export const BANNER = "banner";

// OPEN SNACKBAR FUNCTION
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

// RECAPTCHA AND SIGN-IN-WITH-PHONE-NUMNER FUNCTION
const foundElement = () => {
    const recaptchaWindow = [...document.getElementsByTagName("iframe")]?.find(
        (x) => x.src.includes("google.com/recaptcha/api2/bframe")
    )?.parentNode?.parentNode as HTMLDivElement;

    return recaptchaWindow;
};

const initObserver = () => {
    const interval = setInterval(() => {
        const recaptchaWindow = foundElement();
        if (recaptchaWindow) {
            clearInterval(interval);
            new MutationObserver(() => {
                if (
                    recaptchaWindow.style.visibility !== "visible" ||
                    recaptchaWindow.style.opacity !== "1" ||
                    recaptchaWindow.style.top !== "10px"
                ) {
                    recaptchaWindow.style.opacity = "1";
                    recaptchaWindow.style.visibility = "visible";
                    recaptchaWindow.style.top = "10px";
                }
            }).observe(recaptchaWindow, {
                attributeFilter: ["style"],
            });
        }
    }, 500);
};

export const setUpRecaptcha = async (
    recaptchaContainer: string,
    number: string
) => {
    window.recaptchaVerifier = new RecaptchaVerifier(
        recaptchaContainer,
        {
            size: "invisible",
        },
        auth
    );
    initObserver();
    const verificationToken = await window.recaptchaVerifier.verify();
    if (verificationToken) {
        return signInWithPhoneNumber(auth, number, window.recaptchaVerifier);
    }
};

// BASE-QUERY FUNCTION FOR REDUX API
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

// FUNCTION TO SET DATA TO LOCAL-STORAGE
export const setUserAuthDetailsInLocalStorage = (
    key: string,
    value: string
) => {
    const obj: AuthInterface =
        localStorage.getItem("userAuthDetails") &&
        JSON.parse(localStorage.getItem("userAuthDetails") ?? "");
    localStorage.setItem(
        "userAuthDetails",
        JSON.stringify({ ...obj, [key]: value })
    );
};

export const baseQueryWithReAuth: BaseQueryFn<
    string | FetchArgs,
    unknown,
    FetchBaseQueryError
> = async (args: any, api: any, extraOptions: any) => {
    const result = await baseQuery(args, api, extraOptions);
    const userAccessToken = api.getState().authSlice.userAccessToken;
    const isUserAdmin = api.getState().authSlice.userType === UserRoles.ADMIN;

    function handleUserLogout() {
        openSnackbarFunction(
            api.dispatch,
            "Your session has expired, please login to continue",
            "info"
        );
        localStorage.removeItem("userAuthDetails");
        api.dispatch(logoutAction(""));
        api.dispatch(emptyUserData({}));
        api.dispatch(setShowModal(false));
        api.dispatch(storeIsRefreshRefetching(null));
    }

    if (result.error) {
        const response: any = result?.error;

        if (
            userAccessToken &&
            response?.status === 401 &&
            response?.data?.message === "jwt expired"
        ) {
            api.dispatch(storeIsRefreshRefetching(true));
            api.dispatch(setShowAdminModal(false));
            openSnackbarFunction(
                api.dispatch,
                "Session expired, refetching data...",
                "info"
            );
            const refreshToken: string =
                JSON.parse(localStorage.getItem("userAuthDetails") ?? "")
                    .userRefreshToken || "";

            (async () => {
                const userRefreshEndPoint = Urls.REFRESH;
                const adminRefreshEndPoint = `${Urls.ADMIN_URL}/${Urls.REFRESH}`;

                try {
                    const request = await fetch(
                        `${apiRoot}${
                            isUserAdmin
                                ? adminRefreshEndPoint
                                : userRefreshEndPoint
                        }`,
                        {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                                Authorization: `Bearer ${refreshToken}`,
                            },
                        }
                    );
                    const response = await request.json();
                    if (response?.success) {
                        api.dispatch(
                            storeUserAccessToken(
                                response?.data?.accessToken || ""
                            )
                        );
                        setUserAuthDetailsInLocalStorage(
                            "userRefreshToken",
                            response?.data?.refreshToken
                        );
                        api.dispatch(storeIsRefreshRefetching(false));
                    }
                    //  else if (
                    //     [401, 403].includes(response?.status) &&
                    //     ["jwt expired", "INVALID_REFRESH_TOKEN"].includes(
                    //         response?.message
                    //     )
                    // ) {
                    //     openSnackbarFunction(
                    //         api.dispatch,
                    //         "Your session has expired, please login to continue",
                    //         "info"
                    //     );
                    //     localStorage.removeItem("userAuthDetails");
                    //     api.dispatch(logoutAction(""));
                    //     api.dispatch(emptyUserData({}));
                    //     api.dispatch(setShowModal(false));
                    //     api.dispatch(storeIsRefreshRefetching(null));
                    // }
                    else {
                        handleUserLogout();
                    }
                } catch (error) {
                    console.log(error);
                    // handleUserLogout();
                    api.dispatch(storeIsRefreshRefetching(null));
                }
            })();
        }
    }
    return result;
};

// FUNCTION FOR LOOPING THROUGH AN OBJECT
export const loopThroughObject = (object: any) => {
    const arr = [];
    for (const key in object) {
        if (object.hasOwnProperty(key)) {
            if (object[key].length > 0) {
                arr.push(key);
            }
        }
    }
    return arr;
};

// TO CHECK IF ENTERED DATE IS NOT A FUTURE DATE
export const checkFutureDate = (dob: string) => {
    if (!dob) return;
    const today = new Date().getTime();
    const userDobArr = dob.split("/");
    const a = new Date(
        Number(userDobArr[2]),
        Number(userDobArr[1]) - 1,
        Number(userDobArr[0])
    ).getTime();
    return today - a < 0;
};

// CONVERT OBJECTS TO FORM DATA
export const convertObjectToFormData = (obj: any) => {
    const formData = new FormData();
    for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
            if (
                key === "idProofs" ||
                key === "panCard" ||
                key === "vaccineCertificates" ||
                key === "vaccinationCertificates" ||
                (key === "academicCertificates" && obj[key].length)
            ) {
                for (const iterator of obj[key]) {
                    formData.append(key, iterator);
                }
            } else {
                formData.append(key, obj[key]);
            }
        }
    }
    return formData;
};
