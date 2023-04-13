import PlayerProfile from "../Player/ProfilePlayer";
import CoachProfile from "../Coach/ProfileCoach";
import { useSelector } from "react-redux";
import { SelectorInterface } from "../..";

function Profile() {
    const selector = useSelector((store: SelectorInterface) => store);

    const userType = selector.authSlice.userType;

    return <>{userType === "player" ? <PlayerProfile /> : <CoachProfile />}</>;
}

export default Profile;
