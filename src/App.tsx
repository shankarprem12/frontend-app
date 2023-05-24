import { Suspense } from "react";
import { useSelector } from "react-redux";

import Urls from "./utils/Urls";
import { SelectorInterface } from ".";
import LoggedInRoute from "./Routes/LoggedInRoute";
import LoggedOutRoute from "./Routes/LoggedOutRoute";
import { useGetAllSportsQuery, useGetUserDetailsQuery } from "./Redux/Api/api";

import Loader from "./Components/Loader";
import Navbar from "./Components/Navbar";
import SnackbarComponent from "./Components/SnackbarComponent";

function App() {
    const selector = useSelector((store: SelectorInterface) => store);
    const userAccessToken = selector.authSlice.userAccessToken;
    const showAlert = selector.snackbarSlice.showAlert;
    const isPlayer = selector.authSlice.userType === "player";

    useGetAllSportsQuery({ url: Urls.GET_SPORTS });

    const getUserDataReqObj = {
        url: Urls.GET_PLAYER_DETAILS,
        headers: {
            Authorization: `Bearer ${selector.authSlice.userAccessToken}`,
        },
    };
    useGetUserDetailsQuery(getUserDataReqObj, { skip: !isPlayer });

    return (
        <>
            <Navbar />
            <main>
                <Suspense fallback={<Loader />}>
                    {userAccessToken ? <LoggedInRoute /> : <LoggedOutRoute />}
                </Suspense>
            </main>
            {showAlert ? <SnackbarComponent /> : null}
        </>
    );
}

export default App;
