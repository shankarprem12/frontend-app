import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router";

import Paths from "../../utils/Paths";
import { scrollToTop } from "../../global";
import Loader from "../../Components/Loader";
import ProfileTabination from "../../Components/ProfileTabination";
import { ProfileCoachDiv } from "../Coach/ProfileCoach/DetailsCoach/style";
import coachProfilePic from "../../Assets/coachProfilePic.png";

function PlayerToCoach() {
    useEffect(() => {
        scrollToTop();
    }, []);

    const location = useLocation();
    const pathIsCoachBatch =
        location.pathname === "/coaches/coach-profile/coach-batches";
    const pathIsBatchDetails =
        location.pathname ===
        "/coaches/coach-profile/coach-batches/batch-details";
    const pathIsCoachProfile = location.pathname === "/coaches/coach-profile";

    return (
        <ProfileCoachDiv addPadding={false}>
            <header>
                <div>
                    <img src={coachProfilePic} alt="coach" />
                </div>

                <div>
                    <h1>Dharmendra Singh</h1>
                    <p>Football Coach</p>
                </div>
            </header>

            <ProfileTabination
                path1={Paths.SPORTS_COACHES + "/" + Paths.COACH_PROFILE}
                path2={Paths.COACH_BATCHES}
                link1="about coach"
                link2="football batches"
                addActive1={pathIsCoachProfile}
                addActive2={pathIsCoachBatch || pathIsBatchDetails}
            />

            <section>
                <Suspense fallback={<Loader minHeight="45vh" />}>
                    <Outlet />
                </Suspense>
            </section>
        </ProfileCoachDiv>
    );
}

export default PlayerToCoach;
