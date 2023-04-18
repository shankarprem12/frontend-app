import ButtonCustom from "../../../../Components/ButtonCustom";
import coachProfilePic from "../../../../Assets/coachProfilePic.png";
import profileEditIcon from "../../../../Assets/profileEditIcon.svg";
import Loader from "../../../../Components/Loader";
import { Outlet, useLocation, useNavigate } from "react-router";
import { NavLink } from "react-router-dom";
import { Suspense } from "react";
import {
    CompleteProfileDiv,
    ProfilePlayerDiv,
    ProfileProgressDiv,
} from "./style";

function DetailsPlayer() {
    const navigate = useNavigate();
    const urlLocation = useLocation();

    const progressValue = 60;
    const path = urlLocation.pathname === "/profile";

    return (
        <ProfilePlayerDiv>
            <header>
                <div>
                    <img src={coachProfilePic} alt="coach" />
                    <button type="button">
                        <img src={profileEditIcon} alt="edit" />
                    </button>
                </div>

                <div>
                    <h1>Dharmendra Singh</h1>
                    <p>Football Coach</p>
                    {path ? (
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
                                onClick={() => navigate("personal-details")}
                            />
                        </ProfileProgressDiv>
                    ) : (
                        <CompleteProfileDiv>
                            <NavLink replace to="personal-details">
                                personal details
                            </NavLink>
                            <NavLink replace to="kyc-details">
                                KYC details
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

            <Suspense fallback={<Loader />}>
                <Outlet />
            </Suspense>
        </ProfilePlayerDiv>
    );
}

export default DetailsPlayer;
