import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import { MyBatchDiv } from "./style";
import Urls from "../../../../../utils/Urls";
import Paths from "../../../../../utils/Paths";
import { SelectorInterface } from "../../../../..";

import Loader from "../../../../../Components/Loader";
import CoachMyBatch from "../../../../../Components/Card/CoachMyBatch";
import createBatchPlus from "../../../../../Assets/createBatchPlus.svg";
import { useGetBatchesByCoachIdQuery } from "../../../../../Redux/Api/api";

const MyBatches = () => {
    const selector = useSelector((store: SelectorInterface) => store);
    const userData = selector.getUserDetailsSlice.userData;
    const url = "coaches" + "/" + userData._id + "/" + Urls.BATCHES;

    const { data, isLoading } = useGetBatchesByCoachIdQuery({ url });

    const allBatches = data?.data;

    return (
        <MyBatchDiv>
            {isLoading ? (
                <Loader minHeight="35vh" width="85vw" />
            ) : (
                <>
                    <Link
                        className="create_batch_large"
                        to={Paths.CREATE_BATCH}
                    >
                        <img src={createBatchPlus} alt="add-batch" />
                        <span>Create a Batch</span>
                    </Link>
                    {allBatches?.map((batch: any) => {
                        return <CoachMyBatch key={batch?._id} batch={batch} />;
                    })}
                </>
            )}
        </MyBatchDiv>
    );
};

export default MyBatches;
