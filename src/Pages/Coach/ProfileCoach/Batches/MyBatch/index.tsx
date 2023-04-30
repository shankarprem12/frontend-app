import { Link } from "react-router-dom";

import { MyBatchDiv } from "./style";
import Paths from "../../../../../utils/Paths";
import CoachMyBatch from "../../../../../Components/Card/CoachMyBatch";
import createBatchPlus from "../../../../../Assets/createBatchPlus.svg";

const MyBatches = () => {
    return (
        <MyBatchDiv>
            <Link className="create_batch_large" to={Paths.CREATE_BATCH}>
                <img src={createBatchPlus} alt="add-batch" />
                <span>Create a Batch</span>
            </Link>
            <CoachMyBatch />
            <CoachMyBatch />
            <CoachMyBatch />
        </MyBatchDiv>
    );
};

export default MyBatches;
