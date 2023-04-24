import { useEffect, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { scrollToTop } from "../../global";
import { SportsSection } from "./style";
import CoachBriefCard from "../../Components/Card/CoachBriefCard";

function Sports() {
    useEffect(() => {
        scrollToTop();
    }, []);

    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const sportsName = useMemo(() => {
        return searchParams.get("sports");
    }, [searchParams]);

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
