import { useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { scrollToTop } from "../../global";
import { CoachCardArticle, SportsSection } from "./style";
import ButtonCustom from "../../Components/ButtonCustom";

import mapPin from "../../Assets/mapPin.svg";
import coach from "../../Assets/coach.png";
import experienceBriefcase from "../../Assets/experienceBriefcase.svg";

function Sports() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const sportsName = useMemo(() => {
        return searchParams.get("sports");
    }, [searchParams]);

    scrollToTop();

    return (
        <SportsSection>
            <header>
                <p>
                    <span onClick={() => navigate(-1)}>Home</span>
                    <span>&gt;</span>
                    <span>{sportsName} coaches</span>
                </p>
                <h1>{sportsName} coaches</h1>
                <h2>Results for 238 {sportsName} coaches</h2>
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
