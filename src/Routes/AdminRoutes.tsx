import { lazy } from "react";
import { useRoutes } from "react-router-dom";
import Paths from "../utils/Paths";

const Layout = lazy(() => import("../Pages/Admin/Layout"));
const AdminLoginPage = lazy(() => import("../Pages/Admin/AdminLoginPage"));

function AdminRoute() {
    return false ? <AdminLoggedInRoutes /> : <AdminLoggedOutRoutes />;
}
export default AdminRoute;

const AdminLoggedInRoutes = () => {
    const AdminLoggedInRoutes = useRoutes([
        {
            path: Paths.ADMIN,
            element: <Layout />,
        },
    ]);
    return AdminLoggedInRoutes;
};

const AdminLoggedOutRoutes = () => {
    const AdminLoggedOutRoutes = useRoutes([
        {
            path: Paths.ADMIN,
            element: <AdminLoginPage />,
        },
    ]);
    return AdminLoggedOutRoutes;
};
