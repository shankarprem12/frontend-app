import { useNavigate } from "react-router";

import { CoachCardArticle } from "./style";
import ButtonCustom from "../../ButtonCustom";
import Paths from "../../../utils/Paths";

import coach from "../../../Assets/coach.png";
import mapPin from "../../../Assets/mapPin.svg";
import experienceBriefcase from "../../../Assets/experienceBriefcase.svg";

const CoachBriefCard = ({
    _id,
    fullName,
    location,
    sportsId,
    experience,
}: any) => {
    const navigate = useNavigate();

    return (
        <CoachCardArticle>
            <header>
                <img src={coach} alt="coach" />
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
