import { Suspense, useEffect, useState } from "react";
import { useSelector } from "react-redux";

import Urls from "./utils/Urls";
import LoggedInRoute from "./Routes/LoggedInRoute";
import LoggedOutRoute from "./Routes/LoggedOutRoute";
import { SelectorInterface, UserLocationIntreface } from ".";
import { useGetAllSportsQuery, useGetUserDetailsQuery } from "./Redux/Api/api";

import Loader from "./Components/Loader";
import Navbar from "./Components/Navbar";

function App() {
    const selector = useSelector((store: SelectorInterface) => store);
    const userAccessToken = selector.authSlice.userAccessToken;
    const isPlayer = selector.authSlice.userType === "player";
    const [userLocation, setUserLocation] =
        useState<UserLocationIntreface | null>(null);

    useGetAllSportsQuery({ url: Urls.GET_SPORTS });

    const getUserDataReqObj = {
        url: Urls.GET_PLAYER_DETAILS,
        headers: {
            Authorization: `Bearer ${selector.authSlice.userAccessToken}`,
        },
    };
    useGetUserDetailsQuery(getUserDataReqObj, { skip: !isPlayer });

    useEffect(() => {
        setTimeout(() => {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    setUserLocation({ latitude, longitude });
                },
                (error) => {
                    console.log("Error getting user location:", error);
                }
            );
        }, 4000);
    }, []);

    console.log(userLocation);

    return (
        <>
            <Navbar />
            <main>
                <Suspense fallback={<Loader />}>
                    {userAccessToken ? <LoggedInRoute /> : <LoggedOutRoute />}
                </Suspense>
            </main>
        </>
    );
}

export default App;
