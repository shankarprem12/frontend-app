import { Suspense, useLayoutEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Loader from "./Components/Loader";
import Navbar from "./Components/Navbar";
import LoggedOutRoute from "./Routes/LoggedOutRoute";
import { storeLoginToken, storeUserType } from "./Redux/Slices/AuthSlice";
import LoggedInRoute from "./Routes/LoggedInRoute";

function App() {
    const dispatch = useDispatch();

    // const selector = useSelector((store: any) => store);
    // console.log("selector", selector?.authSlice.userType);

    const userType = localStorage.getItem("userType");
    const isUserLoggedIn = localStorage.getItem("authToken");

    useLayoutEffect(() => {
        if (userType && isUserLoggedIn) {
            dispatch(storeUserType(userType));
            dispatch(storeLoginToken(isUserLoggedIn));
        }
    }, []);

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
