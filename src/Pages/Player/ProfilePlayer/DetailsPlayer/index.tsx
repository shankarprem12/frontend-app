import { Suspense } from "react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import { Outlet, useLocation, useNavigate } from "react-router";

import {
    CompleteProfileDiv,
    ProfilePlayerDiv,
    ProfileProgressDiv,
} from "./style";
import Paths from "../../../../utils/Paths";
import { SelectorInterface } from "../../../..";
import playerProfile from "../../../../Assets/playerProfile.webp";
import profileEditIcon from "../../../../Assets/profileEditIcon.svg";

import Loader from "../../../../Components/Loader";
import TooltipCustom from "../../../../Components/Tooltip";
import ButtonCustom from "../../../../Components/ButtonCustom";
import ProfileTabination from "../../../../Components/ProfileTabination";

function DetailsPlayer() {
    const navigate = useNavigate();
    const urlLocation = useLocation();
    const selector = useSelector((store: SelectorInterface) => store);

    const progressValue = 60;
    const pathIsProfile = urlLocation.pathname === Paths.PROFILE;
    const pathIsMySession =
        urlLocation.pathname === Paths.PROFILE + "/" + Paths.MY_SESSION;
    const pathIsProfileDetails =
        urlLocation.pathname === Paths.PROFILE + "/" + Paths.PERSONAL_DETAILS;
    const data = selector.getUserDetailsSlice.userData;
    const playerPreferredSport = data.preferredSports[0];
    const sport = selector.getUserDetailsSlice.allSports.find(
        (item: any) => item._id === playerPreferredSport
    );

    return (
        <ProfilePlayerDiv addPadding={pathIsProfileDetails}>
            <header>
                <div>
                    <div>
                        <img src={playerProfile} alt="player" />
                    </div>
                    <button type="button">
                        <TooltipCustom
                            title="Edit profile picture"
                            placement="top"
                            children={<img src={profileEditIcon} alt="edit" />}
                        />
                    </button>
                </div>

                <div className="col-span-2">
                    <h1>{data.fullName}</h1>
                    <p>{sport.name} Player</p>

                    {!pathIsProfileDetails && (
                        <ProfileProgressDiv>
                            <div className="profile-progress-value">
                                <p>{progressValue}%</p>
                                <progress
                                    id="file"
                                    value={progressValue}
                                    max="100"
                                />
                            </div>
                            <ButtonCustom
                                type="button"
                                name="complete your profile"
                                padding="6px 12px 6px 8px"
                                disabled={false}
                                applyWidth={false}
                                fontSize="8px"
                                onClick={() => navigate(Paths.PERSONAL_DETAILS)}
                            />
                        </ProfileProgressDiv>
                    )}

                    {pathIsProfileDetails && (
                        <CompleteProfileDiv>
                            <NavLink replace to={Paths.PERSONAL_DETAILS}>
                                personal details
                            </NavLink>
                        </CompleteProfileDiv>
                    )}
                </div>

                <div className="hidden md:block">
                    <button>
                        <TooltipCustom
                            title="Edit cover photo"
                            placement="top"
                            children={<img src={profileEditIcon} alt="edit" />}
                        />
                    </button>
                </div>
            </header>

            {pathIsProfileDetails ? null : (
                <ProfileTabination
                    path1={Paths.PROFILE}
                    path2={Paths.MY_SESSION}
                    link1="profile"
                    link2="my session"
                    addActive1={pathIsProfile}
                    addActive2={pathIsMySession}
                />
            )}

            <Suspense fallback={<Loader minHeight="45vh" />}>
                <Outlet />
            </Suspense>
        </ProfilePlayerDiv>
    );
}

export default DetailsPlayer;
