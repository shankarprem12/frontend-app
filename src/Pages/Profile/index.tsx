import PlayerProfile from "../Player/ProfilePlayer";
import CoachProfile from "../Coach/ProfileCoach";
import { useEffect } from "react";
import { useNavigate } from "react-router";

function Profile() {
    const navigate = useNavigate();
    const userType = localStorage.getItem("userType");
    const authToken = localStorage.getItem("authToken");

    useEffect(() => {
        if (!authToken) navigate("/");
    }, []);

    return <>{userType === "player" ? <PlayerProfile /> : <CoachProfile />}</>;
}

export default Profile;
