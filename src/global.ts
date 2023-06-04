import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { auth } from "./Lib/firebase";
import { RootState } from "./Redux/Store/Store";
import { openAlert } from "./Redux/Slices/SnackbarSlice";
import { AuthInterface } from "./Redux/Slices/Slices";

export const SPACE_BAR = " ";
export const BATCH_ENROL_MESSAGE = "You have been enroled for this Batch.";
export const BATCH_CREATE_MESSAGE = "Your batch has been created successfully.";

// .env.development VARIABLES
export const apiRoot = import.meta.env.VITE_API_ROOT;
export const RAZORPAY_KEY = import.meta.env.VITE_RAZORPAY_KEY;
export const GOOGLE_LOCATION_API_KEY = import.meta.env.VITE_GOOGLE_KEY;
export const ACCEPT_IMAGE_TYPE = "image/png, image/jpeg, image/webp";

export const DEFAULT_LATITUDE = import.meta.env.VITE_LATITUDE;
export const DEFAULT_LONGITUDE = import.meta.env.VITE_LONGITUDE;
export const DEFAULT_FORMATTED_ADDRESS = import.meta.env.VITE_FORMATTED_ADDRESS;

// FUNCTION TO SCROOL TO TOP
export const scrollToTop = () => window.scrollTo(0, 0);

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

export const convertObjectToFormData = (obj: any) => {
    const formData = new FormData();
    for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
            if (
                key === "idProofs" ||
                key === "panCard" ||
                key === "vaccineCertificates" ||
                key === "vaccinationCertificates" ||
                (key === "academicCertificates" && obj[key].length > 0)
            ) {
                for (let i = 0; i < obj[key].length; i++) {
                    formData.append(key, obj[key][i]);
                }
            } else {
                formData.append(key, obj[key]);
            }
        }
    }
    return formData;
};
