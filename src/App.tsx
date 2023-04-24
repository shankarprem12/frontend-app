import { Suspense, useLayoutEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { SelectorInterface } from ".";
import Loader from "./Components/Loader";
import Navbar from "./Components/Navbar";
import LoggedInRoute from "./Routes/LoggedInRoute";
import LoggedOutRoute from "./Routes/LoggedOutRoute";
import {
    storeUserType,
    storeUserMobileNo,
    storeUserAccessToken,
    storeUserFirebaseToken,
} from "./Redux/Slices/AuthSlice";
import SnackbarComponent from "./Components/SnackbarComponent";
import RegisterPlayer from "./Pages/Player/RegisterPlayer";
import RegisterCoach from "./Pages/Coach/RegisterCoach";

function App() {
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);

    const userAccessToken = selector.authSlice.userAccessToken;
    const showAlert = selector.snackbarSlice.showAlert;

    const userAuthDetails =
        localStorage.getItem("userAuthDetails") &&
        JSON.parse(localStorage.getItem("userAuthDetails") ?? "");

    useLayoutEffect(() => {
        if (userAuthDetails) {
            dispatch(storeUserType(userAuthDetails.userType));
            dispatch(storeUserMobileNo(userAuthDetails.userMobileNo));
            dispatch(storeUserAccessToken(userAuthDetails.userAccessToken));
            dispatch(storeUserFirebaseToken(userAuthDetails.userFirebaseToken));
        } else {
            dispatch(storeUserType(""));
            dispatch(storeUserMobileNo(""));
            dispatch(storeUserAccessToken(""));
            dispatch(storeUserFirebaseToken(""));
        }
    }, []);

    return (
        // <>
        //     <Navbar />
        //     {showAlert ? <SnackbarComponent /> : null}
        //     <main>
        //         <Suspense fallback={<Loader />}>
        //             {userAccessToken ? <LoggedInRoute /> : <LoggedOutRoute />}
        //         </Suspense>
        //     </main>
        // </>
        <RegisterCoach />
    );
}

export default App;
