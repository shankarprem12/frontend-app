import { useSelector } from "react-redux";
import { SelectorInterface } from "../..";
import PlayerRegistration from "../Player/RegisterPlayer";
import CoachRegistration from "../Coach/RegisterCoach";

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
