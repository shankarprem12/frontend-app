import { useState, useEffect, useLayoutEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";

import Urls from "../../utils/Urls";
import { scrollToTop } from "../../global";
import { SelectorInterface } from "../..";
import coachProfilePic from "../../Assets/coachProfilePic.svg";
import {
    useGetBatchesByCoachIdQuery,
    useGetCoachBySportIdQuery,
} from "../../Redux/Api/api";

import AboutCoach from "./AboutCoach";
import CoachBatches from "./CoachBatches";
import Loader from "../../Components/Loader";
import ProfileTabination from "../../Components/ProfileTabination";
import { ProfileCoachDiv } from "../Coach/ProfileCoach/DetailsCoach/style";

function PlayerToCoach() {
    useEffect(() => {
        scrollToTop();
    }, []);

    const [searchParams] = useSearchParams();
    const selector = useSelector((store: SelectorInterface) => store);

    const [tabination, setTabination] = useState<string>("about coach");
    const [userDpBlobUrl, setUserDpBlobUrl] = useState<string>("");
    const [userBannerBlobUrl, setUserBannerBlobUrl] = useState<string>("");

    const coachId = useMemo(() => {
        return searchParams.get("coach-id");
    }, [searchParams]);

    const sportsId = useMemo(() => {
        return searchParams.get("sport-id");
    }, [searchParams]);

    const { data, isLoading } = useGetCoachBySportIdQuery({
        url: Urls.SPORTS + "/" + sportsId + "/" + Urls.GET_COACHES,
    });
    const { data: allBatches, isLoading: batchesIsLoading } =
        useGetBatchesByCoachIdQuery({
            url: "coaches" + "/" + coachId + "/" + Urls.BATCHES,
        });

    const allSports = selector.getUserDetailsSlice.allSports;
    const sportsName = allSports?.find(
        (item: any) => item._id === sportsId
    )?.name;
    const coach = data?.data?.find((item: any) => item._id === coachId);

    useLayoutEffect(() => {
        if (coach?.bannerImageUrl) {
            setUserBannerBlobUrl(coach?.bannerImageUrl);
        }
        if (coach?.profileImageUrl) {
            setUserDpBlobUrl(coach?.profileImageUrl);
        }
    }, []);

    return (
        <>
            {isLoading || batchesIsLoading ? (
                <Loader />
            ) : (
                <ProfileCoachDiv
                    addPadding={false}
                    bannerUrl={userBannerBlobUrl}
                >
                    <header>
                        <div>
                            <img
                                src={userDpBlobUrl || coachProfilePic}
                                alt="coach"
                            />
                        </div>

                        <div>
                            <h1>{coach?.fullName}</h1>
                            <p>{sportsName} Coach</p>
                        </div>
                    </header>

                    <ProfileTabination
                        link1="about coach"
                        link2="batches"
                        setTabination={setTabination}
                        addActive1={tabination === "about coach"}
                        addActive2={tabination === "batches"}
                    />

                    <section>
                        {tabination === "about coach" ? (
                            <AboutCoach
                                fullName={coach?.fullName}
                                sportsExperties={coach?.sportsExperties}
                                trainingLocations={coach?.trainingLocations}
                            />
                        ) : tabination === "batches" ? (
                            <CoachBatches
                                batches={allBatches?.data}
                                sportsName={sportsName}
                            />
                        ) : null}
                    </section>
                </ProfileCoachDiv>
            )}
        </>
    );
}

export default PlayerToCoach;
