import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyDfdgrIJVzAwpdogZ2HKmas5oUHiBqd_B4",
    authDomain: "sportzentric-dev.firebaseapp.com",
    projectId: "sportzentric-dev",
    storageBucket: "sportzentric-dev.appspot.com",
    messagingSenderId: "356197657817",
    appId: "1:356197657817:web:f74073e90fbfdcbf11e2c8",
    measurementId: "G-1W0GH50BRN",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
