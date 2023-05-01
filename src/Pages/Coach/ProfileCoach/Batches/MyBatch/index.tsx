import { Link } from "react-router-dom";
import { useNavigate } from "react-router";

import { MyBatchDiv } from "./style";
import createBatchButton from "../../../../../Assets/createBatchButton.svg";
import createBatchPlus from "../../../../../Assets/createBatchPlus.svg";
import Paths from "../../../../../utils/Paths";
import CoachMyBatch from "../../../../../Components/Card/CoachMyBatch";

const MyBatches = () => {
    const navigate = useNavigate();

    return (
        <MyBatchDiv>
            <Link className="create_batch_large" to={Paths.CREATE_BATCH}>
                <img src={createBatchPlus} alt="add-batch" />
                <span>Create a Batch</span>
                {/* <img src={createBatchButton} alt="add-batch" /> */}
            </Link>
            <CoachMyBatch />
            <CoachMyBatch />
            <CoachMyBatch />
        </MyBatchDiv>
    );
};

export default MyBatches;
