import { useSelector } from "react-redux";
import { useEffect, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Container, Skeleton } from "@mui/material";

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
            {(error as any)?.status === 422 ? (
                <NothingToShow>
                    <h3>
                        No coaches found for <span>this sport</span>
                    </h3>
                    <h4>Nothing to show</h4>
                </NothingToShow>
            ) : isError ? (
                <p className="something-went-wrong">Something went wrong !</p>
            ) : (
                <>
                    <header>
                        <Container sx={{ padding: "0 !important" }}>
                            <p>
                                <span onClick={() => navigate("/")}>Home</span>
                                <span>&gt;</span>
                                <span>{sportsName} coaches</span>
                            </p>
                            <h1>{sportsName} coaches</h1>
                            {isLoading ? (
                                <Skeleton variant="rectangular" width={160} />
                            ) : allCoachesArray?.length ? (
                                <h2>
                                    Results for {allCoachesArray?.length}
                                    {SPACE_BAR}
                                    {sportsName} coaches
                                </h2>
                            ) : (
                                <h2>No results found</h2>
                            )}
                        </Container>
                    </header>

                    {isLoading ? (
                        <Loader minHeight="50vh" />
                    ) : (
                        <section>
                            <Container>
                                {allCoachesArray?.length ? (
                                    allCoachesArray.map((coach: any) => {
                                        return (
                                            <CoachBriefCard
                                                key={coach._id}
                                                _id={coach._id}
                                                sportsId={sportsId}
                                                profileImage={
                                                    coach.profileImageUrl
                                                }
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
                                    <NothingToShow>
                                        <h3>
                                            We couldn't find any coaches
                                            available for{" "}
                                            <span>{sportsName}</span>
                                        </h3>
                                        <h4>No results to display</h4>
                                    </NothingToShow>
                                )}
                            </Container>
                        </section>
                    )}
                </>
            )}
        </SportsSection>
    );
}

export default Sports;
