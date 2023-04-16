import { useState } from "react";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";

import { ProfileIconsContainer } from "./style";
import { logoutAction } from "../../Redux/Slices/AuthSlice";
import { useUserLogOutMutation } from "../../Redux/Api/api";

import userProfile from "../../Assets/userProfile.webp";
import ProfileButtonBell from "../../Assets/ProfileButtonBell.svg";
import ProfileButtonDownArrow from "../../Assets/ProfileButtonDownArrow.svg";
import { openAlert } from "../../Redux/Slices/SnackbarSlice";

function ProfileButton() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [userLogOut] = useUserLogOutMutation();
    const selector = useSelector((store: any) => store);

    const token = selector.authSlice.userToken;

    const [show, setShow] = useState(false);

    const handleLogout = async () => {
        const reqObject = {
            url: "auth/logout",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        };
        try {
            const response: any = await userLogOut(reqObject).unwrap();
            if (!response.success && response.status != 200) return;
            dispatch(
                openAlert({
                    message: "Logged out successfully",
                    severity: "success",
                })
            );
            localStorage.removeItem("userAuthDetails");
            dispatch(logoutAction(""));
            navigate("/");
        } catch (error: any) {
            console.log(error);
            if (error.status === 401) {
                dispatch(
                    openAlert({
                        message: String(error.data.message),
                        severity: "error",
                    })
                );
                return;
            }
            dispatch(
                openAlert({
                    message: String(error),
                    severity: "error",
                })
            );
        }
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
