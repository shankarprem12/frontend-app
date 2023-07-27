import { lazy, useEffect } from "react";
import { useSelector } from "react-redux";
import { useRoutes } from "react-router-dom";

import Paths from "../utils/Paths";
import { SelectorInterface } from "..";
import UserRoles from "../utils/UserRoles";
import { AdminRootDiv } from "../Style/style";

const PageNotFound = lazy(() => import("../Pages/Error"));
const Layout = lazy(() => import("../Pages/Admin/Layout"));
const Dashboard = lazy(() => import("../Pages/Admin/Layout/Dashboard"));
const AdminLoginPage = lazy(() => import("../Pages/Admin/AdminLoginPage"));
const Transactions = lazy(() => import("../Pages/Admin/Layout/Transactions"));
const UserDetails = lazy(
    () => import("../Pages/Admin/Layout/UserManagement/UserDetails")
);
const UserManagement = lazy(
    () => import("../Pages/Admin/Layout/UserManagement")
);

function AdminRoute() {
    const selector = useSelector((store: SelectorInterface) => store);
    const isUserOn404Page = selector.getUserDetailsSlice.isUserOn404Page;
    const userAccessToken = selector.authSlice.userAccessToken;
    const isUserAdmin = selector.authSlice.userType === UserRoles.ADMIN;

    useEffect(() => {
        if (isUserOn404Page) document.title = "404 | Page not found";
        else document.title = "SportZentric | Admin";
    }, [isUserOn404Page]);

    return (
        <AdminRootDiv>
            {userAccessToken && isUserAdmin ? (
                <AdminLoggedInRoutes />
            ) : (
                <AdminLoggedOutRoutes />
            )}
        </AdminRootDiv>
    );
}
export default AdminRoute;

const AdminLoggedInRoutes = () => {
    const AdminLoggedInRoutes = useRoutes([
        {
            path: "*",
            element: <PageNotFound />,
        },
        {
            path: Paths.ADMIN,
            element: <Layout />,
            children: [
                {
                    index: true,
                    element: <Dashboard />,
                },
                {
                    path: Paths.USER_MANAGEMENT,
                    element: <UserManagement />,
                },
                {
                    path: Paths.TRANSACTIONS,
                    element: <Transactions />,
                },
                {
                    path: `${Paths.USER_MANAGEMENT}/:id`,
                    element: <UserDetails />,
                },
            ],
        },
    ]);
    return AdminLoggedInRoutes;
};

const AdminLoggedOutRoutes = () => {
    const AdminLoggedOutRoutes = useRoutes([
        {
            path: "*",
            element: <PageNotFound />,
        },
        {
            path: Paths.ADMIN,
            element: <AdminLoginPage />,
        },
    ]);
    return AdminLoggedOutRoutes;
};
