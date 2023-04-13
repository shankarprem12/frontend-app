import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";

import { ProfileIconsContainer } from "./style";
import { logoutAction } from "../../Redux/Slices/AuthSlice";
import userProfile from "../../Assets/userProfile.webp";
import ProfileButtonBell from "../../Assets/ProfileButtonBell.svg";
import ProfileButtonDownArrow from "../../Assets/ProfileButtonDownArrow.svg";

function ProfileButton() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [show, setShow] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem("userType");
        localStorage.removeItem("authToken");
        localStorage.removeItem("userIsRegistered");
        dispatch(logoutAction(""));
        navigate("/");
    };

    return (
        <ProfileIconsContainer>
            <img src={ProfileButtonBell} alt="notification" />
            <img
                onClick={() => navigate("profile")}
                id="userDp"
                src={userProfile}
                alt="userProfile"
            />
            <button
                style={{ display: show ? "block" : "none" }}
                onClick={handleLogout}
            >
                Logout
            </button>
            <img
                onClick={() => setShow(!show)}
                src={ProfileButtonDownArrow}
                alt="arrow"
            />
        </ProfileIconsContainer>
    );
}

export default ProfileButton;
