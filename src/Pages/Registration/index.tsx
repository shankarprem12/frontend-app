import { useSelector } from "react-redux";
import { SelectorInterface } from "../..";
import CoachRegistration from "../Coach/RegisterCoach";
import PlayerRegistration from "../Player/RegisterPlayer";

function Registration() {
    const selector = useSelector((store: SelectorInterface) => store);
    const userType = selector.authSlice.userType;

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
