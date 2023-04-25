import { useState } from "react";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";

import Paths from "../../utils/Paths";
import { ProfileIconsContainer } from "./style";
import { openSnackbarFunction } from "../../global";
import { logoutAction } from "../../Redux/Slices/AuthSlice";
import { useUserLogOutMutation } from "../../Redux/Api/api";

import userProfile from "../../Assets/userProfile.webp";
import ProfileButtonBell from "../../Assets/ProfileButtonBell.svg";
import ProfileButtonDownArrow from "../../Assets/ProfileButtonDownArrow.svg";

function ProfileButton() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [userLogOut] = useUserLogOutMutation();
    const selector = useSelector((store: any) => store);

    const userAccessToken = selector.authSlice.userAccessToken;
    const isCoach = selector.authSlice.userType === "coach";

    const [show, setShow] = useState(false);

    const handleLogout = async () => {
        const reqObject = {
            url: "auth/logout",
            headers: {
                Authorization: `Bearer ${userAccessToken}`,
            },
        };
        try {
            const response: any = await userLogOut(reqObject).unwrap();
            if (!response.success && response.status != 200) return;
            openSnackbarFunction(
                dispatch,
                "Logged out successfully",
                "success"
            );
            localStorage.removeItem("userAuthDetails");
            dispatch(logoutAction(""));
            navigate("/");
        } catch (error: any) {
            console.log(error);
            if (error.status === 401) {
                openSnackbarFunction(
                    dispatch,
                    String(error.data.message),
                    "error"
                );
                return;
            }
            openSnackbarFunction(dispatch, String(error), "error");
        }
    };

    const handleProfileClick = () => {
        isCoach
            ? navigate(Paths.PROFILE + "/" + Paths.BATCHES)
            : navigate(Paths.PROFILE);
    };

    return (
        <ProfileIconsContainer>
            <img
                onClick={handleProfileClick}
                id="userDp"
                src={userProfile}
                alt="userProfile"
            />
            <img src={ProfileButtonBell} alt="notification" />
            <div
                style={{
                    display: show ? "flex" : "none",
                }}
            >
                <button onClick={handleLogout}>Logout</button>
                {isCoach ? (
                    <button
                        id="coach-create-batch-button"
                        onClick={() =>
                            navigate(
                                Paths.PROFILE +
                                    "/" +
                                    Paths.BATCHES +
                                    "/" +
                                    Paths.CREATE_BATCH
                            )
                        }
                    >
                        Create Batch
                    </button>
                ) : null}
                <button onClick={handleLogout}>Edit Profile</button>
            </div>
            <img
                onClick={() => setShow(!show)}
                src={ProfileButtonDownArrow}
                alt="arrow"
            />
        </ProfileIconsContainer>
    );
}

export default ProfileButton;
