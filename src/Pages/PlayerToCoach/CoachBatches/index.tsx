import { useState } from "react";

import Urls from "../../../utils/Urls";
import { CoachBatchesDiv } from "./style";
import BatchDetails from "../BatchDetails";
import { useGetBatchesByCoachIdQuery } from "../../../Redux/Api/api";

import Loader from "../../../Components/Loader";
import PlayerMyBatch from "../../../Components/Card/PlayerMyBatch";
import NothingToShow from "../../../Components/NothingToShow";

function CoachBatches({ coachId }: any) {
    const [showBatchDetails, setShowBatchDetails] = useState<boolean>(false);
    const [batchObject, setBatchObject] = useState<any>({});

    const { data, isLoading, isError } = useGetBatchesByCoachIdQuery({
        url: `coaches/${coachId}/${Urls.BATCHES}`,
    });

    return (
        <>
            {isLoading ? (
                <Loader minHeight="45vh" />
            ) : isError ? (
                <p className="something-went-wrong">Something went wrong !</p>
            ) : (
                <CoachBatchesDiv showBatchDetails={showBatchDetails}>
                    {showBatchDetails ? (
                        <BatchDetails batchObject={batchObject} />
                    ) : data?.data?.length ? (
                        data?.data?.map((batch: any) => {
                            return (
                                <PlayerMyBatch
                                    showMoreDetails
                                    key={batch?._id}
                                    gender={batch?.gender}
                                    venue={batch?.venue.title}
                                    batchName={batch?.batchName}
                                    sportName={batch?.sport.name.toLowerCase()}
                                    days={Object.keys(batch?.timeSlots)}
                                    func={() => {
                                        setShowBatchDetails(true);
                                        setBatchObject(batch);
                                    }}
                                />
                            );
                        })
                    ) : (
                        <NothingToShow>
                            <h3>No batches found</h3>
                            <h4>Nothing to show !</h4>
                        </NothingToShow>
                    )}
                </CoachBatchesDiv>
            )}
        </>
    );
}

export default CoachBatches;
