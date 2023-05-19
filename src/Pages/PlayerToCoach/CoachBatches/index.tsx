import { useState } from "react";
import { CoachBatchesDiv } from "./style";
import BatchDetails from "../BatchDetails";
import PlayerMyBatch from "../../../Components/Card/PlayerMyBatch";

function CoachBatches({ batches, sportsName }: any) {
    const [showBatchDetails, setShowBatchDetails] = useState<boolean>(false);
    const [batchObject, setBatchObject] = useState<any>({});

    return (
        <CoachBatchesDiv showBatchDetails={showBatchDetails}>
            {showBatchDetails ? (
                <BatchDetails batchObject={batchObject} />
            ) : batches && batches.length ? (
                batches?.map((batch: any) => (
                    <PlayerMyBatch
                        key={batch._id}
                        bgColor="var(--color-primary)"
                        showMoreDetails
                        batch={batch}
                        sportsName={sportsName}
                        setShowBatchDetails={setShowBatchDetails}
                        setBatchObject={setBatchObject}
                    />
                ))
            ) : (
                <p>No batches found !</p>
            )}
        </CoachBatchesDiv>
    );
}

export default CoachBatches;
