import PlayerMyBatch from "../../../Components/Card/PlayerMyBatch";
import { CoachBatchesDiv } from "./style";

function CoachBatches() {
    return (
        <CoachBatchesDiv>
            <PlayerMyBatch bgColor="var(--color-primary)" showMoreDetails/>
            <PlayerMyBatch bgColor="var(--color-primary)" showMoreDetails/>
            <PlayerMyBatch bgColor="var(--color-primary)" showMoreDetails/>
            <PlayerMyBatch bgColor="var(--color-primary)" showMoreDetails/>
        </CoachBatchesDiv>
    );
}

export default CoachBatches;
