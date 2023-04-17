import { useNavigate, useParams } from "react-router-dom";
import ButtonCustom from "../../Components/ButtonCustom";
import { CoachCardArticle, SportsSection } from "./style";
import { scrollToTop } from "../../global";

import mapPin from "../../Assets/mapPin.svg";
import coach from "../../Assets/coach.png";
import experienceBriefcase from "../../Assets/experienceBriefcase.svg";

function Sports() {
    const sportName = useParams();
    const navigate = useNavigate();
    scrollToTop();

    return (
        <SportsSection>
            <header>
                <p>
                    <span onClick={() => navigate(-1)}>Home</span>
                    <span>&gt;</span>
                    <span>{sportName.sports} coaches</span>
                </p>
                <h1>{sportName.sports} coaches</h1>
                <h2>Results for 238 {sportName.sports} coaches</h2>
            </header>

            <section>
                <CoachBriefCard />
                <CoachBriefCard />
                <CoachBriefCard />
                <CoachBriefCard />
                <CoachBriefCard />
                <CoachBriefCard />
                <CoachBriefCard />
                <CoachBriefCard />
            </section>
        </SportsSection>
    );
}

export default Sports;

const CoachBriefCard = () => {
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
                    onClick={() => null}
                />
            </footer>
        </CoachCardArticle>
    );
};
