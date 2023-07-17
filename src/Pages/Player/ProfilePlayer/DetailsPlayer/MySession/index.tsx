import { useDispatch, useSelector } from "react-redux";

import { MySessionSection } from "./style";
import Urls from "../../../../../utils/Urls";
import { SelectorInterface } from "../../../../..";
import { useGetPlayerSessionsQuery } from "../../../../../Redux/Api/api";
import { setBatchDetailsModal } from "../../../../../Redux/Slices/ModalSlice";

import Loader from "../../../../../Components/Loader";
import NothingToShow from "../../../../../Components/NothingToShow";
import PlayerMyBatch from "../../../../../Components/Card/PlayerMyBatch";

function MySession() {
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);

    const reqObj = {
        url: Urls.PLAYER_SESSIONS,
        headers: {
            Authorization: `Bearer ${selector.authSlice.userAccessToken}`,
        },
    };
    const { data, isLoading } = useGetPlayerSessionsQuery(reqObj, {
        refetchOnMountOrArgChange: true,
    });

    return (
        <MySessionSection>
            {isLoading ? (
                <Loader minHeight="40vh" width="85vw" />
            ) : (
                <>
                    {data?.data.length ? (
                        data?.data.map((batch: any) => {
                            const obj = {
                                ...batch?.batch,
                                renewDate: batch?.renewDate,
                                latestAmountPaid: batch?.latestAmountPaid,
                                joiningDate: batch?.joiningDate,
                            };
                            return (
                                <PlayerMyBatch
                                    key={obj?._id}
                                    sportName={obj?.sport.name.toLowerCase()}
                                    userBatchName={obj?.batchName}
                                    venue={obj?.venue.title}
                                    gender={obj?.gender}
                                    days={Object.keys(obj?.timeSlots)}
                                    func={() =>
                                        dispatch(
                                            setBatchDetailsModal({
                                                show: true,
                                                batch: obj,
                                            })
                                        )
                                    }
                                />
                            );
                        })
                    ) : (
                        <NothingToShow>
                            <h3>No sessions found</h3>
                            <h4>Nothing to show !</h4>
                        </NothingToShow>
                    )}
                </>
            )}
        </MySessionSection>
    );
}

export default MySession;
