import { Suspense, useEffect } from "react";
import { Outlet } from "react-router";
import Loader from "../../../Components/Loader";
import { scrollToTop } from "../../../global";

function ProfilePlayer() {
    useEffect(() => {
        scrollToTop();
    }, []);

    return (
        <Suspense fallback={<Loader />}>
            <Outlet />
        </Suspense>
    );
}

export default ProfilePlayer;
