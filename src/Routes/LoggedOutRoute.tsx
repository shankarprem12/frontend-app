import { lazy } from "react";
import { Navigate, Outlet, useRoutes } from "react-router-dom";

const Home = lazy(() => import("../Pages/Home"));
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
                    path: "registration",
                    element: <Registration />,
                },
            ],
        },
    ]);

    return routes;
}

export default LoggedOutRoute;
