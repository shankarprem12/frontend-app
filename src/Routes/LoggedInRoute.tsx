import { lazy } from "react";
import { Navigate, Outlet, useRoutes } from "react-router-dom";

const Home = lazy(() => import("../Pages/Home"));
const Profile = lazy(() => import("../Pages/Profile"));
const Registration = lazy(() => import("../Pages/Registration"));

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
                    path: "",
                    element: <Home />,
                },
                // {
                //     path: "registration",
                //     element: <Registration />,
                // },
                {
                    path: "profile",
                    element: <Profile />,
                },
            ],
        },
    ]);

    return routes;
}

export default LoggedInRoute;
