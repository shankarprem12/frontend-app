import { Suspense } from "react";
import { useSelector } from "react-redux";

import { SelectorInterface } from ".";
import Loader from "./Components/Loader";
import Navbar from "./Components/Navbar";
import LoggedInRoute from "./Routes/LoggedInRoute";
import LoggedOutRoute from "./Routes/LoggedOutRoute";
import SnackbarComponent from "./Components/SnackbarComponent";

function App() {
    const selector = useSelector((store: SelectorInterface) => store);
    const userAccessToken = selector.authSlice.userAccessToken;
    const showAlert = selector.snackbarSlice.showAlert;

    return (
        <>
            <Navbar />
            {showAlert ? <SnackbarComponent /> : null}
            <main>
                <Suspense fallback={<Loader />}>
                    {userAccessToken ? <LoggedInRoute /> : <LoggedOutRoute />}
                </Suspense>
            </main>
        </>
    );
}

export default App;
