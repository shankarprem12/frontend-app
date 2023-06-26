import { Suspense, useEffect } from "react";
import { Navigate, useLocation } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { ThemeProvider } from "@mui/material/styles";

import Urls from "./utils/Urls";
import Paths from "./utils/Paths";
import theme from "./Style/Theme";
import { SelectorInterface } from ".";
import { RootMain } from "./Style/style";
import UserRoles from "./utils/UserRoles";
import LoggedInRoute from "./Routes/LoggedInRoute";
import LoggedOutRoute from "./Routes/LoggedOutRoute";
import { setUserLocation } from "./Redux/Slices/GetUserDetails";
import {
    useGetAcademiesQuery,
    useGetAllSportsQuery,
    useGetUserDetailsQuery,
} from "./Redux/Api/api";

import {
    DEFAULT_LATITUDE,
    DEFAULT_LONGITUDE,
    GOOGLE_LOCATION_API_KEY,
    DEFAULT_FORMATTED_ADDRESS,
} from "./global";
import Navbar from "./Components/Navbar";
import Loader from "./Components/Loader";
import AdminRoute from "./Routes/AdminRoutes";

function App() {
    const url = useLocation();
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);

    const userAccessToken = selector.authSlice.userAccessToken;
    const isRefreshRefetching = selector.authSlice.isRefreshRefetching;
    const isPlayer = selector.authSlice.userType === UserRoles.PLAYER;
    const isAdminRoute = url.pathname.split("/").includes(UserRoles.ADMIN);
    const userType = selector.authSlice.userType;

    const getUserDataReqObj = {
        url: Urls.GET_PLAYER_DETAILS,
        headers: {
            Authorization: `Bearer ${selector.authSlice.userAccessToken}`,
        },
    };
    useGetUserDetailsQuery(getUserDataReqObj, { skip: !isPlayer });
    useGetAllSportsQuery({ url: Urls.GET_SPORTS });
    useGetAcademiesQuery({ url: Urls.GET_ACADEMIES });

    useEffect(() => {
        const userLocation = localStorage.getItem("userLocation");
        if (!userLocation) {
            setTimeout(() => {
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        const { latitude, longitude } = position.coords;
                        getGeolocationData(latitude, longitude);
                    },
                    (error) => {
                        const locationObj = {
                            formattedAddress: DEFAULT_FORMATTED_ADDRESS,
                            lat: Number(DEFAULT_LATITUDE),
                            long: Number(DEFAULT_LONGITUDE),
                        };
                        dispatch(setUserLocation(locationObj));
                    }
                );
            }, 1000);
        } else dispatch(setUserLocation(JSON.parse(userLocation)));
    }, []);

    const getGeolocationData = async (latitude: number, longitude: number) => {
        const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${GOOGLE_LOCATION_API_KEY}`;

        try {
            const response = await fetch(url);
            const data = await response.json();

            if (data.status === "OK" && data.results.length > 0) {
                let city = "";
                let state = "";
                const result = data.results[0];
                const { lat, lng } = result.geometry.location;
                const addressComponents = result.address_components;

                for (const component of addressComponents) {
                    const componentTypes = component.types;
                    if (componentTypes.includes("locality")) {
                        city = component.long_name;
                    }
                    if (
                        componentTypes.includes("administrative_area_level_1")
                    ) {
                        state = component.long_name;
                    }
                }

                const locationObj = {
                    formattedAddress: `${city}, ${state}`,
                    lat,
                    long: lng,
                };
                dispatch(setUserLocation(locationObj));
            } else {
                console.log("No results found");
            }
        } catch (error) {
            console.error("Error:", error);
        }
    };

    return (
        <>
            {isAdminRoute &&
            (userType !== UserRoles.COACH || userType !== UserRoles.PLAYER) ? (
                <Suspense fallback={<Loader />}>
                    <ThemeProvider theme={theme}>
                        <AdminRoute />
                    </ThemeProvider>
                </Suspense>
            ) : (
                <>
                    {isRefreshRefetching ? (
                        <Loader />
                    ) : userType === UserRoles.ADMIN ? (
                        <Navigate replace to={Paths.ADMIN} />
                    ) : (
                        <>
                            <Navbar />
                            <RootMain>
                                <Suspense fallback={<Loader />}>
                                    {userAccessToken &&
                                    userType !== UserRoles.ADMIN ? (
                                        <LoggedInRoute />
                                    ) : (
                                        <LoggedOutRoute />
                                    )}
                                </Suspense>
                            </RootMain>
                        </>
                    )}
                </>
            )}
        </>
    );
}

export default App;
