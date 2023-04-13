import { Suspense, useEffect, useLayoutEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { SelectorInterface } from ".";
import Loader from "./Components/Loader";
import Navbar from "./Components/Navbar";
import LoggedInRoute from "./Routes/LoggedInRoute";
import LoggedOutRoute from "./Routes/LoggedOutRoute";
import {
    storeAuthToken,
    storeIsRegistered,
    storeUserType,
} from "./Redux/Slices/AuthSlice";

function App() {
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);

    const authToken = selector.authSlice.userToken;
    const userIsRegistered = selector.authSlice.userIsRegistered;

    const userType = localStorage.getItem("userType");
    const isUserLoggedIn = localStorage.getItem("authToken");
    const IsRegistered =
        localStorage.getItem("userIsRegistered") &&
        JSON.parse(localStorage.getItem("userIsRegistered") ?? "");

    useLayoutEffect(() => {
        if (userType) {
            dispatch(storeUserType(userType));
        } else {
            dispatch(storeUserType(null));
        }

        if (isUserLoggedIn) {
            dispatch(storeAuthToken(isUserLoggedIn));
        } else {
            dispatch(storeAuthToken(null));
        }

        if (IsRegistered) {
            dispatch(storeIsRegistered(IsRegistered));
        } else {
            dispatch(storeIsRegistered(false));
        }
    }, []);

    return (
        <>
            <Navbar />
            <main>
                <Suspense fallback={<Loader />}>
                    {authToken && userIsRegistered ? (
                        <LoggedInRoute />
                    ) : (
                        <LoggedOutRoute />
                    )}
                </Suspense>
            </main>
        </>
    );
}

export default App;
