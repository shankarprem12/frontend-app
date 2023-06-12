import { lazy, useEffect } from "react";
import { Navigate, useRoutes } from "react-router-dom";
import Paths from "../utils/Paths";
import { AdminRootDiv } from "../Style/style";

const Layout = lazy(() => import("../Pages/Admin/Layout"));
const Dashboard = lazy(() => import("../Pages/Admin/Layout/Dashboard"));
const AdminLoginPage = lazy(() => import("../Pages/Admin/AdminLoginPage"));
const UserDetails = lazy(
    () => import("../Pages/Admin/Layout/UserManagement/UserDetails")
);
const UserManagement = lazy(
    () => import("../Pages/Admin/Layout/UserManagement")
);

function AdminRoute() {
    useEffect(() => {
        document.title = "Sportzentric | Admin";
    }, []);

    return (
        <AdminRootDiv>
            {false ? <AdminLoggedInRoutes /> : <AdminLoggedOutRoutes />}
        </AdminRootDiv>
    );
}
export default AdminRoute;

const AdminLoggedInRoutes = () => {
    const AdminLoggedInRoutes = useRoutes([
        {
            path: "*",
            element: <Navigate replace to={Paths.ADMIN} />,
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
            element: <Navigate replace to={Paths.ADMIN} />,
        },
        {
            path: Paths.ADMIN,
            element: <AdminLoginPage />,
        },
    ]);
    return AdminLoggedOutRoutes;
};
