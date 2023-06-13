import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const VITE_FB_APP_ID = import.meta.env.VITE_FB_APP_ID;
const VITE_FB_API_KEY = import.meta.env.VITE_FB_API_KEY;
const VITE_FB_PROJECT_ID = import.meta.env.VITE_FB_PROJECT_ID;
const VITE_FB_AUTH_DOMAIN = import.meta.env.VITE_FB_AUTH_DOMAIN;
const VITE_FB_MSG_SENDER_ID = import.meta.env.VITE_FB_MSG_SENDER_ID;
const VITE_FB_STORAGE_BUCKET = import.meta.env.VITE_FB_STORAGE_BUCKET;
const VITE_FB_MEASUREMENT_ID = import.meta.env.VITE_FB_MEASUREMENT_ID;

const firebaseConfig = {
    apiKey: VITE_FB_API_KEY,
    authDomain: VITE_FB_AUTH_DOMAIN,
    projectId: VITE_FB_PROJECT_ID,
    storageBucket: VITE_FB_STORAGE_BUCKET,
    messagingSenderId: VITE_FB_MSG_SENDER_ID,
    appId: VITE_FB_APP_ID,
    measurementId: VITE_FB_MEASUREMENT_ID,
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
