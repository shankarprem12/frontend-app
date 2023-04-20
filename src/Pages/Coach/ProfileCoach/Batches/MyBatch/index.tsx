import { Link } from "react-router-dom";
import { useNavigate } from "react-router";

import { MyBatchDiv } from "./style";
import createBatchButton from "../../../../../Assets/createBatchButton.svg";
import Paths from "../../../../../utils/Paths";
import UserMyBatch from "../../../../../Components/Card/UserMyBatch";

const MyBatches = () => {
    const navigate = useNavigate();

    return (
        <MyBatchDiv>
            {/* <Link className="create_batch_large" to={Paths.CREATE_BATCH}>
                Create a Batch
                <img src={createBatchButton} alt="add-batch" />
            </Link> */}
            <UserMyBatch />
            <button type="button" onClick={() => navigate(Paths.CREATE_BATCH)}>
                +
            </button>
        </MyBatchDiv>
    );
};

export default MyBatches;
