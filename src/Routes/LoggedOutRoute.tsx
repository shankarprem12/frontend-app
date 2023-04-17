import { lazy } from "react";
import { Navigate, Outlet, useRoutes } from "react-router-dom";

const Home = lazy(() => import("../Pages/Home"));
const Sports = lazy(() => import("../Pages/Sports"));
const Welcome = lazy(() => import("../Pages/Welcome"));
const AuthOtp = lazy(() => import("../Pages/Auth/AuthOtp"));
const AuthPhone = lazy(() => import("../Pages/Auth/AuthPhone"));
const Registration = lazy(() => import("../Pages/Registration"));

function LoggedOutRoute() {
    // console.log("logged out Route");

    const routes = useRoutes([
        {
            path: "*",
            element: <Navigate replace to="/" />,
        },
        {
            path: "/",
            element: <Outlet />,
            children: [
                {
                    index: true,
                    element: <Home />,
                },
                {
                    path: "welcome",
                    element: <Welcome />,
                },
                {
                    path: "authentication",
                    element: <Outlet />,
                    children: [
                        {
                            index: true,
                            element: <AuthPhone />,
                        },
                        {
                            path: "otp",
                            element: <AuthOtp />,
                        },
                    ],
                },
                {
                    path: "registration",
                    element: <Registration />,
                },
                {
                    path: ":sports",
                    element: <Sports />,
                },
            ],
        },

        // BELOW ROUTES TO BE REMOVED
        {
            path: "profile",
            element: <Profile />,
            children: [
                {
                    index: true,
                    element: <Details />,
                },
                {
                    path: "personal-details",
                    element: <PersonalDetails />,
                },
                {
                    path: "kyc-details",
                    element: <KycDetails />,
                },
            ],
        },
    ]);

    return routes;
}

export default LoggedOutRoute;

const Profile = lazy(() => import("../Pages/Profile"));
const Details = lazy(() => import("../Pages/Details"));
const KycDetails = lazy(() => import("../Pages/Details/KycDetails"));
const PersonalDetails = lazy(() => import("../Pages/Details/PersonalDetails"));
