import { useState } from "react";
import { CoachBatchesDiv } from "./style";
import BatchDetails from "../BatchDetails";
import PlayerMyBatch from "../../../Components/Card/PlayerMyBatch";

function CoachBatches({ batches, sportsName }: any) {
    const [showBatchDetails, setShowBatchDetails] = useState<boolean>(false);

    return (
        <CoachBatchesDiv showBatchDetails={showBatchDetails}>
            {showBatchDetails ? (
                <BatchDetails />
            ) : batches && batches.length ? (
                batches?.map((batch: any) => (
                    <PlayerMyBatch
                        key={batch._id}
                        bgColor="var(--color-primary)"
                        showMoreDetails
                        batch={batch}
                        sportsName={sportsName}
                        setShowBatchDetails={setShowBatchDetails}
                    />
                ))
            ) : (
                <p>No batches found !</p>
            )}
        </CoachBatchesDiv>
    );
}

export default CoachBatches;
