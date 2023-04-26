import { Suspense } from "react";
import { Link, NavLink } from "react-router-dom";
import { Outlet, useLocation, useNavigate } from "react-router";

import {
    CompleteProfileDiv,
    ProfilePlayerDiv,
    ProfileProgressDiv,
} from "./style";
import Paths from "../../../../utils/Paths";
import Loader from "../../../../Components/Loader";
import ButtonCustom from "../../../../Components/ButtonCustom";
import playerProfile from "../../../../Assets/playerProfile.webp";
import profileEditIcon from "../../../../Assets/profileEditIcon.svg";

function DetailsPlayer() {
    const navigate = useNavigate();
    const urlLocation = useLocation();

    const progressValue = 60;
    const pathIsProfile = urlLocation.pathname === Paths.PROFILE;
    const pathIsMySession =
        urlLocation.pathname === Paths.PROFILE + "/" + Paths.MY_SESSION;

    return (
        <ProfilePlayerDiv addPadding={pathIsProfile}>
            <header>
                <div>
                    <div>
                        <img src={playerProfile} alt="player" />
                    </div>
                    <button type="button">
                        <img src={profileEditIcon} alt="edit" />
                    </button>
                </div>

                <div>
                    <h1>Rahul</h1>
                    <p>Football Player</p>
                    {pathIsProfile ? (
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
                                fontSize="12px"
                                onClick={() => navigate(Paths.PERSONAL_DETAILS)}
                            />
                        </ProfileProgressDiv>
                    ) : (
                        <CompleteProfileDiv>
                            <NavLink replace to={Paths.PERSONAL_DETAILS}>
                                personal details
                            </NavLink>
                        </CompleteProfileDiv>
                    )}
                </div>

                <div>
                    <button>
                        <img src={profileEditIcon} alt="edit" />
                    </button>
                </div>
            </header>

            <div className="session-profile-tabs">
                <Link
                    className={pathIsProfile ? "active" : ""}
                    to={Paths.PROFILE}
                >
                    profile
                </Link>
                <Link
                    className={pathIsMySession ? "active" : ""}
                    to={Paths.MY_SESSION}
                >
                    my session
                </Link>
            </div>

            <Suspense fallback={<Loader minHeight="45vh" />}>
                <Outlet />
            </Suspense>
        </ProfilePlayerDiv>
    );
}

export default DetailsPlayer;
