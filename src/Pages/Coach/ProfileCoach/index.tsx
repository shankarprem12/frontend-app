import { Suspense } from "react";
import { Outlet } from "react-router";
import Loader from "../../../Components/Loader";

function ProfileCoach() {
    return (
        <Suspense fallback={<Loader />}>
            <Outlet />
        </Suspense>
    );
}

export default ProfileCoach;
