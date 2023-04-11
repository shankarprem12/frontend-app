import { lazy } from "react";
import { Outlet, useRoutes } from "react-router-dom";

const Home = lazy(() => import("../Pages/Home"));
const Welcome = lazy(() => import("../Pages/Welcome"));
const AuthOtp = lazy(() => import("../Pages/Auth/AuthOtp"));
const AuthPhone = lazy(() => import("../Pages/Auth/AuthPhone"));
const CoachProfile = lazy(() => import("../Pages/Coach/ProfileCoach"));
const PlayerProfile = lazy(() => import("../Pages/Player/ProfilePlayer"));
const CoachRegistration = lazy(() => import("../Pages/Coach/RegisterCoach"));
const PlayerRegistration = lazy(() => import("../Pages/Player/RegisterPlayer"));

function PublicRoutes() {
    const routes = useRoutes([
        {
            path: "/",
            element: <Outlet />,
            children: [
                {
                    path: "",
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
                            path: "",
                            element: <AuthPhone />,
                        },
                        {
                            path: "otp",
                            element: <AuthOtp />,
                        },
                    ],
                },
                {
                    path: "player-registration",
                    element: <PlayerRegistration />,
                },
                {
                    path: "coach-registration",
                    element: <CoachRegistration />,
                },
                {
                    path: "player-profile",
                    element: <PlayerProfile />,
                },
                {
                    path: "coach-profile",
                    element: <CoachProfile />,
                },
            ],
        },
    ]);

    return routes;
}

export default PublicRoutes;
