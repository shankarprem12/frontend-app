import { Suspense, useEffect } from "react";
import { Outlet } from "react-router";

import { scrollToTop } from "../../../global";
import Loader from "../../../Components/Loader";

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
