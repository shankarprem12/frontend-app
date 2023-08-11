import { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";

import Paths from "../../utils/Paths";
import TooltipCustom from "../Tooltip";
import { SelectorInterface } from "../..";
import UserRoles from "../../utils/UserRoles";
import { ProfileIconsContainer } from "./style";
import { openSnackbarFunction } from "../../global";
import { setShowModal } from "../../Redux/Slices/ModalSlice";

import small_default_dp from "../../Assets/small_default_dp.svg";
// import ProfileButtonBell from "../../Assets/ProfileButtonBell.svg";
import ProfileButtonDownArrow from "../../Assets/ProfileButtonDownArrow.svg";

function ProfileButton({ top }: any) {
    const ref = useRef(null);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const urlLocation = useLocation();
    const selector = useSelector((store: SelectorInterface) => store);

    const [show, setShow] = useState<boolean>(false);

    const data = selector.getUserDetailsSlice.userData;
    const isCoach = selector.authSlice.userType === UserRoles.COACH;
    // const isProfilePage = urlLocation.pathname === Paths.PROFILE;
    // const isMySessionPage = urlLocation.pathname === Paths.PROFILE + "/" + Paths.MY_SESSION;
    // const isCompleteProfilePage = urlLocation.pathname === Paths.PROFILE + "/" + Paths.PERSONAL_DETAILS;
    // const isCompleteKycPage = urlLocation.pathname === Paths.PROFILE + "/" + Paths.KYC_DETAILS;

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
        navigate(Paths.PROFILE);
        setShow(false);
    };

    return (
        <ProfileIconsContainer top={top} ref={ref} show={show}>
            <img
                onClick={handleProfileClick}
                id="userDp"
                src={data?.profileImageUrl || small_default_dp}
                alt={"userProfile"}
            />

            <div className="dropdown-menu">
                <button
                    onClick={() => {
                        navigate(Paths.PROFILE);
                        setShow(false);
                    }}
                >
                    View Profile
                </button>
                <button
                    onClick={() => {
                        navigate(`${Paths.PROFILE}/${Paths.PERSONAL_DETAILS}`);
                        setShow(false);
                    }}
                >
                    Edit Profile
                </button>
                {isCoach ? (
                    <button
                        id="coach-create-batch-button"
                        onClick={() => {
                            if (data?.isProfileComplete) {
                                navigate(
                                    `${Paths.PROFILE}/${Paths.BATCHES}/${Paths.CREATE_BATCH}`
                                );
                            } else {
                                openSnackbarFunction(
                                    dispatch,
                                    "Please complete your profile in order to create a batch",
                                    "info"
                                );
                            }
                            setShow(false);
                        }}
                    >
                        Create Batch
                    </button>
                ) : null}
                <button
                    onClick={() => {
                        dispatch(setShowModal(true));
                        setShow(false);
                    }}
                >
                    Logout
                </button>
            </div>

            <TooltipCustom title="Menu" placement="bottom">
                <img
                    onClick={() => setShow((prev) => !prev)}
                    src={ProfileButtonDownArrow}
                    alt="arrow"
                    id="show-more-details"
                />
            </TooltipCustom>
        </ProfileIconsContainer>
    );
}

export default ProfileButton;
