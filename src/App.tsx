import { Suspense, useLayoutEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { SelectorInterface } from ".";
import Loader from "./Components/Loader";
import Navbar from "./Components/Navbar";
import LoggedInRoute from "./Routes/LoggedInRoute";
import LoggedOutRoute from "./Routes/LoggedOutRoute";
import {
    storeAuthToken,
    storeIsFormFilled,
    storeUserMobileNo,
    storeUserType,
} from "./Redux/Slices/AuthSlice";
import SnackbarComponent from "./Components/SnackbarComponent";

function App() {
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);

    const userAuthToken = selector.authSlice.userToken;
    const userIsFormFilled = selector.authSlice.userIsFormFilled;
    const showAlert = selector.snackbarSlice.showAlert;

    const userAuthDetails =
        localStorage.getItem("userAuthDetails") &&
        JSON.parse(localStorage.getItem("userAuthDetails") ?? "");

    useLayoutEffect(() => {
        if (userAuthDetails) {
            dispatch(storeUserType(userAuthDetails.userType));
            dispatch(storeAuthToken(userAuthDetails.userAuthToken));
            dispatch(storeUserMobileNo(userAuthDetails.userMobileNo));
            dispatch(storeIsFormFilled(userAuthDetails.userIsFormFilled));
        } else {
            dispatch(storeUserType(""));
            dispatch(storeAuthToken(""));
            dispatch(storeUserMobileNo(""));
            dispatch(storeIsFormFilled(false));
        }
    }, []);

    return (
        <>
            <Navbar />
            {showAlert ? <SnackbarComponent /> : null}
            <main>
                <Suspense fallback={<Loader />}>
                    {userAuthToken && userIsFormFilled ? (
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
