import { useNavigate } from "react-router";
import { CoachCardArticle } from "./style";
import ButtonCustom from "../../ButtonCustom";

import mapPin from "../../../Assets/mapPin.svg";
import coach from "../../../Assets/coach.png";
import experienceBriefcase from "../../../Assets/experienceBriefcase.svg";
import Paths from "../../../utils/Paths";

const CoachBriefCard = () => {
    const navigate = useNavigate();

    return (
        <CoachCardArticle>
            <header>
                <img src={coach} alt="coach" />
                <h3>Andrew Maskowisk</h3>
                <p>
                    <img src={mapPin} alt="location" />
                    Prague
                </p>
                <h4>
                    <img src={experienceBriefcase} alt="experience" />5 years
                    Experience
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
                    onClick={() => navigate(Paths.COACH_PROFILE)}
                />
            </footer>
        </CoachCardArticle>
    );
};

export default CoachBriefCard;
