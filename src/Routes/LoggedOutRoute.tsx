import { lazy } from "react";
import { Navigate, Outlet, useRoutes } from "react-router-dom";
import Paths from "../utils/Paths";

const Auth = lazy(() => import("../Pages/Auth"));
const Home = lazy(() => import("../Pages/Home"));
const About = lazy(() => import("../Pages/About"));
const Sports = lazy(() => import("../Pages/Sports"));
const Welcome = lazy(() => import("../Pages/Welcome"));
const Registration = lazy(() => import("../Pages/Registration"));
const PrivacyPolicy = lazy(() => import("../Pages/PrivacyPolicy"));
const PlayerToCoach = lazy(() => import("../Pages/PlayerToCoach"));
const TermsOfServices = lazy(() => import("../Pages/TermsOfServices"));
const AboutCoach = lazy(() => import("../Pages/PlayerToCoach/AboutCoach"));
const CoachBatches = lazy(() => import("../Pages/PlayerToCoach/CoachBatches"));
const BatchDetails = lazy(() => import("../Pages/PlayerToCoach/BatchDetails"));

function LoggedOutRoute() {
    const routes = useRoutes([
        {
            path: "*",
            element: <Navigate replace to="/" />,
        },
        {
            path: `${Paths.ADMIN}/*`,
            element: <Navigate replace to={Paths.ADMIN} />,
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
                    path: Paths.ABOUT_US,
                    element: <About />,
                },
                {
                    path: Paths.TERMS_OF_SERVICES,
                    element: <TermsOfServices />,
                },
                {
                    path: Paths.PRIVACY_POLICY,
                    element: <PrivacyPolicy />,
                },
                {
                    path: Paths.WELCOME,
                    element: <Welcome />,
                },
                {
                    path: Paths.AUTHENTICATION,
                    element: <Auth />,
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
                                    element: <Outlet />,
                                    children: [
                                        {
                                            index: true,
                                            element: <CoachBatches />,
                                        },
                                        {
                                            path: Paths.BATCH_DETAILS,
                                            element: <BatchDetails />,
                                        },
                                    ],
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
