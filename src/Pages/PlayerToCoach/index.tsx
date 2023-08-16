import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { Container } from "@mui/material";

import { SelectorInterface } from "../..";
import { scrollToTop } from "../../global";
import coachProfilePic from "../../Assets/coachProfilePic.svg";
import { useGetCoachByCoachIdQuery } from "../../Redux/Api/api";

import AboutCoach from "./AboutCoach";
import CoachBatches from "./CoachBatches";
import Loader from "../../Components/Loader";
import ProfileTabination from "../../Components/ProfileTabination";
import { ProfileCoachDiv } from "../Coach/ProfileCoach/DetailsCoach/style";

function PlayerToCoach() {
    useEffect(() => {
        scrollToTop();
    }, []);

    const selector = useSelector((store: SelectorInterface) => store);
    const [searchParams] = useSearchParams();
    const allSports = selector.getUserDetailsSlice.allSports;

    const [userDpBlobUrl, setUserDpBlobUrl] = useState<string>("");
    const [tabination, setTabination] = useState<string>("about coach");
    const [userBannerBlobUrl, setUserBannerBlobUrl] = useState<string>("");

    const coachId = useMemo(() => {
        return searchParams.get("coach-id");
    }, [searchParams]);

    const sportsId = useMemo(() => {
        return searchParams.get("sport-id");
    }, [searchParams]);

    const sportsName = allSports?.find(
        (item: any) => item._id === sportsId
    )?.name;

    const { data, isLoading } = useGetCoachByCoachIdQuery({
        url: `coaches/${coachId}/profile`,
    });
    const coach = data?.data;

    useEffect(() => {
        if (coach?.bannerImageUrl) {
            setUserBannerBlobUrl(coach?.bannerImageUrl);
        } else {
            setUserBannerBlobUrl("");
        }
        if (coach?.profileImageUrl) {
            setUserDpBlobUrl(coach?.profileImageUrl);
        } else {
            setUserDpBlobUrl("");
        }
        setTabination("about coach");
    }, [coach]);

    return (
        <>
            {isLoading ? (
                <Loader />
            ) : (
                <ProfileCoachDiv
                    addPadding={false}
                    bannerUrl={userBannerBlobUrl}
                >
                    <header>
                        <Container>
                            <div>
                                <img
                                    src={userDpBlobUrl || coachProfilePic}
                                    alt="coach"
                                />
                            </div>

                            <div>
                                <h1>{coach?.fullName}</h1>
                                <p>{sportsName || "Sports"} Coach</p>
                            </div>
                        </Container>
                    </header>

                    <ProfileTabination
                        link1="about coach"
                        link2="batches"
                        setTabination={setTabination}
                        addActive1={tabination === "about coach"}
                        addActive2={tabination === "batches"}
                    />

                    <section>
                        <Container sx={{ padding: "0 !important" }}>
                            {tabination === "about coach" ? (
                                <AboutCoach
                                    fullName={coach?.fullName}
                                    sportsExperties={coach?.sportsExperties}
                                    trainingLocations={coach?.trainingLocations}
                                />
                            ) : tabination === "batches" ? (
                                <CoachBatches coachId={coachId} />
                            ) : null}
                        </Container>
                    </section>
                </ProfileCoachDiv>
            )}
        </>
    );
}

export default PlayerToCoach;
