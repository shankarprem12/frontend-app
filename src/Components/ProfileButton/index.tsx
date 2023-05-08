import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";

import Loader from "../Loader";
import Paths from "../../utils/Paths";
import { SelectorInterface } from "../..";
import { ProfileIconsContainer } from "./style";
import { openSnackbarFunction } from "../../global";
import { logoutAction } from "../../Redux/Slices/AuthSlice";
import { useUserLogOutMutation } from "../../Redux/Api/api";

import userProfile from "../../Assets/userProfile.webp";
import ProfileButtonBell from "../../Assets/ProfileButtonBell.svg";
import ProfileButtonDownArrow from "../../Assets/ProfileButtonDownArrow.svg";
import Urls from "../../utils/Urls";

function ProfileButton() {
    // const ref = useRef(null);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [userLogOut] = useUserLogOutMutation();
    const selector = useSelector((store: SelectorInterface) => store);

    const userAccessToken = selector.authSlice.userAccessToken;
    const isCoach = selector.authSlice.userType === "coach";

    const [show, setShow] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);

    // useEffect(() => {
    //     const handleClickOutside = (event: any) => {
    //         // @ts-ignore
    //         if (ref.current && !ref.current.contains(event.target)) {
    //             setShow(false);
    //         }
    //     };
    //     document.addEventListener("click", handleClickOutside);
    //     return () => {
    //         document.removeEventListener("click", handleClickOutside);
    //     };
    // }, []);

    const handleLogout = async () => {
        setLoading(true);
        const reqObject = {
            url: Urls.USER_LOGOUT,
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
            setLoading(false);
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
            } else {
                openSnackbarFunction(dispatch, String(error), "error");
            }
            setLoading(false);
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
                <button onClick={() => navigate(Paths.PROFILE)}>
                    View Profile
                </button>
                <button
                    onClick={() =>
                        navigate(Paths.PROFILE + "/" + Paths.PERSONAL_DETAILS)
                    }
                >
                    Edit Profile
                </button>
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
                <button onClick={handleLogout}>
                    {loading ? (
                        <Loader color="inherit" small minHeight="20.5px" />
                    ) : (
                        "Logout"
                    )}
                </button>
            </div>
            <img
                onClick={() => setShow(!show)}
                src={ProfileButtonDownArrow}
                alt="arrow"
                id="show-more-details"
                // ref={ref}
            />
        </ProfileIconsContainer>
    );
}

export default ProfileButton;
