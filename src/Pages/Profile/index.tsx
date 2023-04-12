import PlayerProfile from "../Player/ProfilePlayer";
import CoachProfile from "../Coach/ProfileCoach";

function Profile() {
    const userType = localStorage.getItem("userType");
    return <>{userType === "player" ? <PlayerProfile /> : <CoachProfile />}</>;
}

export default Profile;
