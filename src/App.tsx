import { Suspense, useLayoutEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Loader from "./Components/Loader";
import Navbar from "./Components/Navbar";
import PublicRoutes from "./Routes/PublicRoutes";
import { storeLoginToken, storeUserType } from "./Redux/Slices/AuthSlice";

function App() {
    const dispatch = useDispatch();

    // const selector = useSelector((store: any) => store);
    // console.log("selector", selector?.authSlice.userType);

    useLayoutEffect(() => {
        const userType = localStorage.getItem("userType");
        const isUserLoggedIn = localStorage.getItem("authToken");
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
                    <PublicRoutes />
                </Suspense>
            </main>
        </>
    );
}

export default App;
