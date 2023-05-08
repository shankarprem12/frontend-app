import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";

import Tooltip from "../Tooltip";
import Paths from "../../utils/Paths";
import { SelectorInterface } from "../..";
import { ProfileIconsContainer } from "./style";

import userProfile from "../../Assets/userProfile.webp";
import ProfileButtonBell from "../../Assets/ProfileButtonBell.svg";
import ProfileButtonDownArrow from "../../Assets/ProfileButtonDownArrow.svg";
import { setShowModal } from "../../Redux/Slices/ModalSlice";

function ProfileButton({ top }: any) {
    const ref = useRef(null);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const selector = useSelector((store: SelectorInterface) => store);

    const isCoach = selector.authSlice.userType === "coach";
    const [show, setShow] = useState<boolean>(false);

    useEffect(() => {
        const handleClickOutside = (event: any) => {
            // @ts-ignore
            if (ref.current && !ref.current.contains(event.target)) {
                setShow(false);
            }
        };
        document.addEventListener("click", handleClickOutside);
        return () => {
            document.removeEventListener("click", handleClickOutside);
        };
    }, []);

    const handleProfileClick = () => {
        isCoach
            ? navigate(Paths.PROFILE + "/" + Paths.BATCHES)
            : navigate(Paths.PROFILE);
        setShow(false);
    };

    return (
        <ProfileIconsContainer top={top} ref={ref} show={show}>
            <img
                onClick={handleProfileClick}
                id="userDp"
                src={userProfile}
                alt="userProfile"
            />
            <Tooltip
                content="Notifications"
                children={
                    <img
                        src={ProfileButtonBell}
                        alt="notification"
                        onClick={() => setShow(false)}
                        id="notification-icon"
                    />
                }
            />
            <div className="dropdown-menu">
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
                <button onClick={() => dispatch(setShowModal(true))}>
                    Logout
                </button>
            </div>

            <Tooltip
                content="Menu"
                children={
                    <img
                        onClick={() => setShow(!show)}
                        src={ProfileButtonDownArrow}
                        alt="arrow"
                        id="show-more-details"
                    />
                }
            />
        </ProfileIconsContainer>
    );
}

export default ProfileButton;
