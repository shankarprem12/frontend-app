import { Suspense } from "react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import { Outlet, useLocation, useNavigate } from "react-router";

import {
    CompleteProfileDiv,
    ProfileCoachDiv,
    ProfileProgressDiv,
} from "./style";
import Paths from "../../../../utils/Paths";
import { SelectorInterface } from "../../../..";
import Loader from "../../../../Components/Loader";
import TooltipCustom from "../../../../Components/Tooltip";
import ButtonCustom from "../../../../Components/ButtonCustom";

import verify from "../../../../Assets/verify.svg";
import coachProfilePic from "../../../../Assets/coachProfilePic.png";
import profileEditIcon from "../../../../Assets/profileEditIcon.svg";

function DetailsCoach() {
    const navigate = useNavigate();
    const urlLocation = useLocation();
    const selector = useSelector((store: SelectorInterface) => store);

    const data = selector.getUserDetailsSlice.userData;
    const pathIsProfile = urlLocation.pathname === Paths.PROFILE;
    const progressValue = selector.getUserDetailsSlice.userData
        .isProfileComplete
        ? 100
        : 60;

    const avatar = data?.profileImageUrl;

    return (
        <ProfileCoachDiv addPadding={pathIsProfile}>
            <header>
                <div>
                    <img src={avatar || coachProfilePic} alt="coach" />
                    <button type="button">
                        <TooltipCustom
                            title="Edit profile picture"
                            placement="top"
                            children={<img src={profileEditIcon} alt="edit" />}
                        />
                    </button>
                </div>

                <div>
                    <h1>
                        {data?.fullName}
                        {data?.isProfileComplete && (
                            <TooltipCustom
                                title="Profile Completed"
                                placement="top"
                                children={<img src={verify} alt="verified" />}
                            />
                        )}
                    </h1>
                    <p>{data?.sportsExperties[0]?.name} Coach</p>
                    {pathIsProfile ? (
                        <ProfileProgressDiv
                            isProfileComplete={
                                selector.getUserDetailsSlice.userData
                                    .isProfileComplete
                            }
                        >
                            <div className="profile-progress-value">
                                <p>{progressValue}%</p>
                                <progress
                                    id="file"
                                    value={progressValue}
                                    max="100"
                                />
                            </div>

                            {!data.isProfileComplete && (
                                <ButtonCustom
                                    type="button"
                                    name="complete your profile"
                                    padding="6px 12px 6px 8px"
                                    disabled={false}
                                    applyWidth={false}
                                    fontSize="12px"
                                    onClick={() =>
                                        navigate(Paths.PERSONAL_DETAILS)
                                    }
                                />
                            )}
                        </ProfileProgressDiv>
                    ) : (
                        <CompleteProfileDiv>
                            <NavLink replace to={Paths.PERSONAL_DETAILS}>
                                personal details
                            </NavLink>
                            <NavLink replace to={Paths.KYC_DETAILS}>
                                KYC details
                            </NavLink>
                        </CompleteProfileDiv>
                    )}
                </div>

                <div>
                    <button>
                        <TooltipCustom
                            title="Edit cover photo"
                            placement="top"
                            children={<img src={profileEditIcon} alt="edit" />}
                        />
                    </button>
                </div>
            </header>

            <Suspense fallback={<Loader minHeight="45vh" />}>
                <Outlet />
            </Suspense>
        </ProfileCoachDiv>
    );
}

export default DetailsCoach;
