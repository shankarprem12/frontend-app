import PlayerRegistration from "../Player/RegisterPlayer";
import CoachRegistration from "../Coach/RegisterCoach";

function Registration() {
    const userType = localStorage.getItem("userType");
    return (
        <>
            {userType === "player" ? (
                <PlayerRegistration />
            ) : (
                <CoachRegistration />
            )}
        </>
    );
}

export default Registration;
