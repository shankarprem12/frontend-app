import { Suspense, useLayoutEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Loader from "./Components/Loader";
import Navbar from "./Components/Navbar";
import LoggedOutRoute from "./Routes/LoggedOutRoute";
import { storeLoginToken, storeUserType } from "./Redux/Slices/AuthSlice";
import LoggedInRoute from "./Routes/LoggedInRoute";

function App() {
    const dispatch = useDispatch();
    const selector = useSelector((store: any) => store);

    const userType = localStorage.getItem("userType");
    const isUserLoggedIn = localStorage.getItem("authToken");

    useLayoutEffect(() => {
        if (userType) dispatch(storeUserType(userType));
        else dispatch(storeLoginToken(null));

        if (isUserLoggedIn) dispatch(storeLoginToken(isUserLoggedIn));
        else dispatch(storeLoginToken(null));
    }, [selector]);

    console.log(selector.authSlice);

    return (
        <>
            <Navbar />
            <main>
                <Suspense fallback={<Loader />}>
                    {isUserLoggedIn ? <LoggedInRoute /> : <LoggedOutRoute />}
                </Suspense>
            </main>
        </>
    );
}

export default App;
