import { useSelector } from "react-redux";
import { SelectorInterface } from "../../..";

import PersonalDetailsCoach from "../../Coach/ProfileCoach/DetailsCoach/PersonalDetailsCoach";
import PersonalDetailsPlayer from "../../Player/ProfilePlayer/DetailsPlayer/PersonalDetailsPlayer";

function PersonalDetails() {
    const selector = useSelector((store: SelectorInterface) => store);
    const isCoach = selector.authSlice.userType === "coach";

    return (
        <>{isCoach ? <PersonalDetailsCoach /> : <PersonalDetailsPlayer />}</>
    );
}

export default PersonalDetails;
