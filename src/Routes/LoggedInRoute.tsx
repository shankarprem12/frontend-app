import { lazy } from "react";
import { Navigate, Outlet, useRoutes } from "react-router-dom";

const Home = lazy(() => import("../Pages/Home"));
const Sports = lazy(() => import("../Pages/Sports"));
const Profile = lazy(() => import("../Pages/Profile"));
const Details = lazy(() => import("../Pages/Details"));
const KycDetails = lazy(() => import("../Pages/Details/KycDetails"));
const PersonalDetails = lazy(() => import("../Pages/Details/PersonalDetails"));

function LoggedInRoute() {
    // console.log("logged in Route");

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
                    path: ":sports",
                    element: <Sports />,
                },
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
            ],
        },
    ]);

    return routes;
}

export default LoggedInRoute;
