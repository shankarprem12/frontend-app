import { Suspense, useEffect } from "react";
import { Outlet } from "react-router";

import Urls from "../../../utils/Urls";
import { scrollToTop } from "../../../global";
import Loader from "../../../Components/Loader";
import { useGetAcademiesQuery } from "../../../Redux/Api/api";

function ProfileCoach() {
    useEffect(() => {
        scrollToTop();
    }, []);

    useGetAcademiesQuery({ url: Urls.GET_ACADEMIES });

    return (
        <Suspense fallback={<Loader />}>
            <Outlet />
        </Suspense>
    );
}

export default ProfileCoach;
