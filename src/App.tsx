import { Suspense } from "react";
import { useLocation } from "react-router-dom";

import Loader from "./Components/Loader";
import PublicRoutes from "./Routes/PublicRoutes";
import NavbarAuth from "./Components/Navbar/NavbarAuth";
import NavbarPublic from "./Components/Navbar/NavbarPublic";

function App() {
    const urlLocation = useLocation();
    const isHomePage = urlLocation.pathname === "/";
    const isUserLogin = urlLocation.pathname.split("-")[1] === "profile";

    return (
        <>
            {isHomePage ? (
                <NavbarPublic />
            ) : isUserLogin ? (
                <NavbarPublic />
            ) : (
                <NavbarAuth />
            )}
            <main>
                <Suspense fallback={<Loader />}>
                    <PublicRoutes />
                </Suspense>
            </main>
        </>
    );
}

export default App;
