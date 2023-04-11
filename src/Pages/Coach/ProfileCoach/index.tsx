import { ProfileCoachSection, ProfileSection } from "./style";
import ButtonCustom from "../../../Components/ButtonCustom";
import coachProfilePic from "../../../Assets/coachProfilePic.png";
import profileEditIcon from "../../../Assets/profileEditIcon.svg";

function ProfileCoach() {
    const progressValue = 60;

    return (
        <ProfileCoachSection>
            <header>
                <div>
                    <img src={coachProfilePic} alt="coach" />
                    <button type="button">
                        <img src={profileEditIcon} alt="edit" />
                    </button>
                </div>
                <div>
                    <div className="user-brief-info">
                        <h1>Dharmendra Singh</h1>
                        <p>Football Coach</p>
                        <div className="profile-progress">
                            <p>{progressValue}%</p>
                            <progress
                                id="file"
                                value={progressValue}
                                max="100"
                            />
                        </div>
                    </div>
                    <ButtonCustom
                        type="button"
                        name="complete your profile"
                        padding="6px 12px 6px 8px"
                        disabled={false}
                        applyWidth={false}
                        fontSize="12px"
                    />
                </div>
                <div>
                    <button>
                        <img src={profileEditIcon} alt="edit" />
                    </button>
                </div>
            </header>

            <ProfileSection>
                <div>
                    <h2>About Dharmendra</h2>
                    <p>
                        Dharmendra believes it does not matter how slowly you
                        go, as long as you don’t stop. “The right habits play
                        the most crucial role in one’s health and wellness
                        journey”, according to Dharmendra, AS a Football Coach,
                        He intends to inculate these qualities in his clients
                        lives and help them towards their fitness goal.
                    </p>
                </div>
                <div>
                    <h2>Sport Specialization</h2>
                    <p>&#x2022; Football</p>
                </div>
                <div>
                    <h2>Location</h2>
                    <p>&#x2022; Noida Stadium</p>
                    <p>&#x2022; Jawaharlal Nehru Stadium</p>
                </div>
            </ProfileSection>
        </ProfileCoachSection>
    );
}

export default ProfileCoach;
