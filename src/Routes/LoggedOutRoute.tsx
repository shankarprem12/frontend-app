import { lazy } from "react";
import { Navigate, Outlet, useRoutes } from "react-router-dom";
import Paths from "../utils/Paths";

const Home = lazy(() => import("../Pages/Home"));
const Sports = lazy(() => import("../Pages/Sports"));
const Welcome = lazy(() => import("../Pages/Welcome"));
const AuthOtp = lazy(() => import("../Pages/Auth/AuthOtp"));
const AuthPhone = lazy(() => import("../Pages/Auth/AuthPhone"));
const Registration = lazy(() => import("../Pages/Registration"));
const PlayerToCoach = lazy(() => import("../Pages/PlayerToCoach"));
const AboutCoach = lazy(() => import("../Pages/PlayerToCoach/AboutCoach"));
const CoachBatches = lazy(() => import("../Pages/PlayerToCoach/CoachBatches"));

function LoggedOutRoute() {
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
                    path: Paths.WELCOME,
                    element: <Welcome />,
                },
                {
                    path: Paths.AUTHENTICATION,
                    element: <Outlet />,
                    children: [
                        {
                            index: true,
                            element: <AuthPhone />,
                        },
                        {
                            path: Paths.OTP,
                            element: <AuthOtp />,
                        },
                    ],
                },
                {
                    path: Paths.REGISTRATION,
                    element: <Registration />,
                },
                {
                    path: Paths.SPORTS_COACHES,
                    element: <Outlet />,
                    children: [
                        {
                            path: "",
                            element: <Sports />,
                        },
                        {
                            path: Paths.COACH_PROFILE,
                            element: <PlayerToCoach />,
                            children: [
                                {
                                    index: true,
                                    element: <AboutCoach />,
                                },
                                {
                                    path: Paths.COACH_BATCHES,
                                    element: <CoachBatches />,
                                },
                            ],
                        },
                    ],
                },
            ],
        },
    ]);
    return routes;
}

export default LoggedOutRoute;
