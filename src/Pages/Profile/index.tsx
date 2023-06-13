import { useEffect } from "react";
import { useSelector } from "react-redux";

import Urls from "../../utils/Urls";
import { SelectorInterface } from "../..";
import { scrollToTop } from "../../global";
import Loader from "../../Components/Loader";
import UserRoles from "../../utils/UserRoles";
import CoachProfile from "../Coach/ProfileCoach";
import PlayerProfile from "../Player/ProfilePlayer";
import { useGetUserDetailsQuery } from "../../Redux/Api/api";

function Profile() {
    useEffect(() => {
        scrollToTop();
    }, []);

    const selector = useSelector((store: SelectorInterface) => store);
    const isCoach = selector.authSlice.userType === UserRoles.COACH;

    const getUserDataReqObj = {
        url: isCoach ? Urls.GET_COACH_DETAILS : Urls.GET_PLAYER_DETAILS,
        headers: {
            Authorization: `Bearer ${selector.authSlice.userAccessToken}`,
        },
    };
    const { isLoading } = useGetUserDetailsQuery(getUserDataReqObj);

    return (
        <>
            {isLoading ? (
                <Loader />
            ) : isCoach ? (
                <CoachProfile />
            ) : (
                <PlayerProfile />
            )}
        </>
    );
}

export default Profile;
