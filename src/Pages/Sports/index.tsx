import { useSelector } from "react-redux";
import { useEffect, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import Urls from "../../utils/Urls";
import { SportsSection } from "./style";
import { SelectorInterface } from "../..";
import { SPACE_BAR, scrollToTop } from "../../global";
import { useGetCoachBySportIdQuery } from "../../Redux/Api/api";

import Loader from "../../Components/Loader";
import NothingToShow from "../../Components/NothingToShow";
import CoachBriefCard from "../../Components/Card/CoachBriefCard";

function Sports() {
    useEffect(() => {
        scrollToTop();
    }, []);

    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const selector = useSelector((store: SelectorInterface) => store);
    const userLocation = selector.getUserDetailsSlice.userLocation;

    const sportsId = useMemo(() => {
        return searchParams.get("sports");
    }, [searchParams]);

    const { isLoading, currentData, isError, error } =
        useGetCoachBySportIdQuery({
            url: `${Urls.SPORTS}/${sportsId}/${Urls.GET_COACHES}?latitude=${userLocation.lat}&longitude=${userLocation.long}`,
        });

    const allSports = selector.getUserDetailsSlice.allSports;
    const allCoachesArray = currentData?.data;
    const sportsName = allSports?.find(
        (item: any) => item._id === sportsId
    )?.name;

    return (
        <SportsSection>
            {
                // @ts-ignore
                error?.status === 422 ? (
                    <NothingToShow sport="this sport" />
                ) : isError ? (
                    <p id="something-went-wrong">Something went wrong !</p>
                ) : (
                    <>
                        <header>
                            <p>
                                <span onClick={() => navigate("/")}>Home</span>
                                <span>&gt;</span>
                                <span>{sportsName || sportsId} coaches</span>
                            </p>
                            <h1>{sportsName || sportsId} coaches</h1>
                            <h2>
                                Results for {allCoachesArray?.length}
                                {SPACE_BAR}
                                {sportsName || sportsId} coaches
                            </h2>
                        </header>

                        <section>
                            {isLoading ? (
                                <Loader minHeight="30vh" width="85vw" />
                            ) : allCoachesArray?.length ? (
                                allCoachesArray.map((coach: any) => {
                                    return (
                                        <CoachBriefCard
                                            key={coach._id}
                                            _id={coach._id}
                                            sportsId={sportsId}
                                            profileImage={coach.profileImageUrl}
                                            fullName={coach.fullName}
                                            location={
                                                coach.location.formattedAddress.split(
                                                    ","
                                                )[0]
                                            }
                                            experience={coach.experience}
                                        />
                                    );
                                })
                            ) : (
                                <NothingToShow sport={sportsName || sportsId} />
                            )}
                        </section>
                    </>
                )
            }
        </SportsSection>
    );
}

export default Sports;
