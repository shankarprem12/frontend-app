import { Suspense, useEffect } from "react";
import { Outlet } from "react-router";
import Loader from "../../../Components/Loader";
import { scrollToTop } from "../../../global";

function ProfileCoach() {
    useEffect(() => {
        scrollToTop();
    }, []);

    return (
        <Suspense fallback={<Loader />}>
            <Outlet />
        </Suspense>
    );
}

export default ProfileCoach;
