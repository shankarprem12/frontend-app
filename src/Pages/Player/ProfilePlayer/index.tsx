import { Suspense } from "react";
import { Outlet } from "react-router";
import Loader from "../../../Components/Loader";

function index() {
    return (
        <Suspense fallback={<Loader />}>
            <Outlet />
        </Suspense>
    );
}

export default index;
