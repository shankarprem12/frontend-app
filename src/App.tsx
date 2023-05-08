import { Suspense } from "react";
import { useSelector } from "react-redux";

import Urls from "./utils/Urls";
import { SelectorInterface } from ".";
import LoggedInRoute from "./Routes/LoggedInRoute";
import LoggedOutRoute from "./Routes/LoggedOutRoute";
import { useGetAllSportsQuery } from "./Redux/Api/api";

import Loader from "./Components/Loader";
import Navbar from "./Components/Navbar";
import LogoutModal from "./Components/Logout";
import SnackbarComponent from "./Components/SnackbarComponent";

function App() {
    const selector = useSelector((store: SelectorInterface) => store);
    const userAccessToken = selector.authSlice.userAccessToken;
    const showAlert = selector.snackbarSlice.showAlert;

    useGetAllSportsQuery({ url: Urls.GET_SPORTS });

    return (
        <>
            <Navbar />
            {showAlert ? <SnackbarComponent /> : null}
            <main>
                <Suspense fallback={<Loader />}>
                    {userAccessToken ? <LoggedInRoute /> : <LoggedOutRoute />}
                </Suspense>
            </main>
            <LogoutModal />
        </>
    );
}

export default App;
