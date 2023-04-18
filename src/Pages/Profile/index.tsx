import PlayerProfile from "../Player/ProfilePlayer";
import CoachProfile from "../Coach/ProfileCoach";
import { useSelector } from "react-redux";
import { SelectorInterface } from "../..";

function Profile() {
    const selector = useSelector((store: SelectorInterface) => store);

    const isCoach = selector.authSlice.userType === "coach";

    return <>{isCoach ? <CoachProfile /> : <PlayerProfile />}</>;
}

export default Profile;
