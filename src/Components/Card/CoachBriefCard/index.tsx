import { useNavigate } from "react-router";

import Paths from "../../../utils/Paths";
import { CoachCardArticle } from "./style";
import ButtonCustom from "../../ButtonCustom";

import mapPin from "../../../Assets/mapPin.svg";
import small_default_dp from "../../../Assets/small_default_dp.svg";
import experienceBriefcase from "../../../Assets/experienceBriefcase.svg";

const CoachBriefCard = ({
    _id,
    fullName,
    location,
    sportsId,
    experience,
    profileImage,
}: any) => {
    const navigate = useNavigate();

    return (
        <CoachCardArticle>
            <header>
                <div>
                    <img src={profileImage || small_default_dp} alt="coach" />
                </div>
                <h3>{fullName}</h3>
                <p>
                    <img src={mapPin} alt="location" />
                    {location}
                </p>
                <h4>
                    <img src={experienceBriefcase} alt="experience" />
                    {experience} years Experience
                </h4>
            </header>
            <footer>
                <ButtonCustom
                    type="button"
                    name="view profile"
                    padding="8px 12px"
                    disabled={false}
                    applyWidth={false}
                    fontSize="14px"
                    onClick={() =>
                        navigate(
                            `${Paths.COACH_PROFILE}?sport-id=${sportsId}&coach-id=${_id}`
                        )
                    }
                />
            </footer>
        </CoachCardArticle>
    );
};

export default CoachBriefCard;
