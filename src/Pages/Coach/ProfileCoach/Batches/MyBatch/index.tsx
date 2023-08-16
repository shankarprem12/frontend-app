import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Container } from "@mui/material";

import { MyBatchDiv } from "./style";
import Urls from "../../../../../utils/Urls";
import Paths from "../../../../../utils/Paths";
import { SelectorInterface } from "../../../../..";

import Loader from "../../../../../Components/Loader";
import { openSnackbarFunction } from "../../../../../global";
import CoachMyBatch from "../../../../../Components/Card/CoachMyBatch";
import createBatchPlus from "../../../../../Assets/createBatchPlus.svg";
import { useGetBatchesByCoachIdQuery } from "../../../../../Redux/Api/api";

const MyBatches = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);
    const userData = selector.getUserDetailsSlice.userData;
    const url = "coaches" + "/" + userData._id + "/" + Urls.BATCHES;

    const { data, isLoading } = useGetBatchesByCoachIdQuery({ url });
    const allBatches = data?.data;

    const handleClick = () => {
        if (userData?.isProfileComplete) {
            navigate(Paths.CREATE_BATCH);
        } else {
            openSnackbarFunction(
                dispatch,
                "Please complete your profile in order to create a batch",
                "info"
            );
        }
    };

    return (
        <Container style={{ padding: 0 }}>
            <MyBatchDiv>
                {isLoading ? (
                    <Loader minHeight="35vh" width="85vw" />
                ) : (
                    <>
                        <div
                            className="create_batch_large"
                            onClick={handleClick}
                        >
                            <img src={createBatchPlus} alt="add-batch" />
                            <span>Create a Batch</span>
                        </div>

                        {allBatches?.map((batch: any) => {
                            return (
                                <CoachMyBatch key={batch?._id} batch={batch} />
                            );
                        })}
                    </>
                )}
            </MyBatchDiv>
        </Container>
    );
};

export default MyBatches;
