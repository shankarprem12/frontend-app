import { useState } from "react";
import { CoachBatchesDiv } from "./style";
import BatchDetails from "../BatchDetails";
import PlayerMyBatch from "../../../Components/Card/PlayerMyBatch";

function CoachBatches({ batches }: any) {
    const [showBatchDetails, setShowBatchDetails] = useState<boolean>(false);
    const [batchObject, setBatchObject] = useState<any>({});

    return (
        <CoachBatchesDiv showBatchDetails={showBatchDetails}>
            {showBatchDetails ? (
                <BatchDetails batchObject={batchObject} />
            ) : batches && batches.length ? (
                batches?.map((batch: any) => {
                    return (
                        <PlayerMyBatch
                            showMoreDetails
                            batch={batch}
                            key={batch._id}
                            gender={batch?.gender}
                            venue={batch?.venue.title}
                            batchName={batch?.batchName}
                            sportName={batch?.sport.name}
                            bgColor="var(--color-primary)"
                            days={Object.keys(batch?.timeSlots)}
                            setBatchObject={setBatchObject}
                            setShowBatchDetails={setShowBatchDetails}
                        />
                    );
                })
            ) : (
                <p>No batches found !</p>
            )}
        </CoachBatchesDiv>
    );
}

export default CoachBatches;
